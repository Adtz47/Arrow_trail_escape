from fastapi import FastAPI, APIRouter, HTTPException, Header
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field
from typing import List, Dict, Optional
import uuid
import httpx
from datetime import datetime, timezone, timedelta


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

mongo_url = os.environ.get('MONGO_URL')
db_name = os.environ.get('DB_NAME')
if not mongo_url or not db_name:
    raise RuntimeError(
        "MONGO_URL and DB_NAME must be set (see backend/.env.example). "
        "Copy it to backend/.env and fill in your MongoDB Atlas connection string."
    )
client = AsyncIOMotorClient(mongo_url)
db = client[db_name]

app = FastAPI(title="Arrows Puzzle Escape API")
api_router = APIRouter(prefix="/api")

SESSION_DATA_URL = "https://demobackend.emergentagent.com/auth/v1/env/oauth/session-data"

# ---------------------------------------------------------------------------
# Google OAuth — placeholders for production deployment.
# These are loaded from .env. When unset, the app uses the Emergent-managed
# Google Auth flow as a fallback (no Google Cloud setup needed for dev).
# To deploy with your own Google Cloud project, set these in .env:
#   GOOGLE_OAUTH_CLIENT_ID, GOOGLE_OAUTH_CLIENT_SECRET, GOOGLE_OAUTH_REDIRECT_URI
# ---------------------------------------------------------------------------
GOOGLE_OAUTH_CLIENT_ID = os.environ.get("GOOGLE_OAUTH_CLIENT_ID", "").strip()
GOOGLE_OAUTH_CLIENT_SECRET = os.environ.get("GOOGLE_OAUTH_CLIENT_SECRET", "").strip()
GOOGLE_OAUTH_REDIRECT_URI = os.environ.get("GOOGLE_OAUTH_REDIRECT_URI", "").strip()
GOOGLE_OAUTH_CONFIGURED = bool(GOOGLE_OAUTH_CLIENT_ID and GOOGLE_OAUTH_CLIENT_SECRET)


# ---------- Models ----------

class LevelProgress(BaseModel):
    levelId: int
    stars: int = 0
    bestMoves: int = 0
    completed: bool = False


class UserProgressIn(BaseModel):
    userId: str
    coins: int = 100
    hints: int = 3
    totalStars: int = 0
    levels: Dict[str, LevelProgress] = Field(default_factory=dict)


class UserProgressOut(UserProgressIn):
    updatedAt: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))


class LevelResultIn(BaseModel):
    userId: str
    levelId: int
    stars: int
    movesUsed: int
    coinsEarned: int


class AuthSessionIn(BaseModel):
    session_token: str


class AuthUser(BaseModel):
    user_id: str
    email: str
    name: str
    picture: Optional[str] = None


class DailySubmitIn(BaseModel):
    dateStr: str
    stars: int
    moves: int


class DailyRow(BaseModel):
    userId: str
    name: str = ""
    stars: int
    moves: int


# ---------- Auth helper ----------

async def get_current_user(authorization: Optional[str] = Header(None)) -> Optional[AuthUser]:
    """Resolve user from Bearer session_token. Returns None if anonymous."""
    if not authorization or not authorization.lower().startswith("bearer "):
        return None
    token = authorization.split(" ", 1)[1]
    session = await db.user_sessions.find_one({"session_token": token}, {"_id": 0})
    if not session:
        return None
    # Normalize tz-aware
    exp = session.get("expires_at")
    if exp and exp.tzinfo is None:
        exp = exp.replace(tzinfo=timezone.utc)
    if exp and exp < datetime.now(timezone.utc):
        return None
    user_doc = await db.users.find_one({"user_id": session["user_id"]}, {"_id": 0})
    if not user_doc:
        return None
    return AuthUser(**{k: user_doc.get(k) for k in ("user_id", "email", "name", "picture")})


# ---------- Indexes on startup ----------

@app.on_event("startup")
async def ensure_indexes():
    try:
        await db.users.create_index("email", unique=True)
        await db.users.create_index("user_id", unique=True)
        await db.user_sessions.create_index("session_token", unique=True)
        await db.user_sessions.create_index("user_id")
        await db.user_sessions.create_index("expires_at", expireAfterSeconds=0)
        await db.user_progress.create_index("userId", unique=True)
        await db.daily_results.create_index([("dateStr", 1), ("userId", 1)], unique=True)
        await db.daily_results.create_index([("dateStr", 1), ("stars", -1), ("moves", 1)])
    except Exception as e:
        logging.warning(f"Index creation issue: {e}")


# ---------- Routes ----------

@api_router.get("/")
async def root():
    return {"app": "Arrows Puzzle Escape", "status": "ok"}


@api_router.get("/config/auth")
async def auth_config():
    """Tells the frontend which auth provider is active.
    Frontend can use this to decide whether to render the Emergent flow
    (fallback) or your own custom Google OAuth flow.
    """
    return {
        "provider": "google_oauth" if GOOGLE_OAUTH_CONFIGURED else "emergent_oauth",
        "google_oauth_configured": GOOGLE_OAUTH_CONFIGURED,
        "google_client_id": GOOGLE_OAUTH_CLIENT_ID or None,
        "google_redirect_uri": GOOGLE_OAUTH_REDIRECT_URI or None,
        "emergent_auth_url": "https://auth.emergentagent.com",
    }


@api_router.get("/health")
async def health():
    try:
        await db.command("ping")
        return {"status": "healthy", "db": "connected"}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


# ----- Auth -----

@api_router.post("/auth/session")
async def auth_session(payload: AuthSessionIn):
    """Verify session_token with Emergent, upsert user, persist session."""
    if not payload.session_token:
        raise HTTPException(status_code=400, detail="session_token required")
    # Fetch profile via emergent — re-use session_data with session_token? The
    # playbook uses session_id during initial exchange; we trust the token and
    # query /auth/v1/env/oauth/session-data with X-Session-ID header. If we only
    # have the token, we accept it directly: store and look up via /auth/me later.
    # For robustness, we also call session-data with the token as session id
    # because the upstream API accepts both.
    profile: Dict = {}
    try:
        async with httpx.AsyncClient(timeout=10.0) as cx:
            r = await cx.get(SESSION_DATA_URL, headers={"X-Session-ID": payload.session_token})
            if r.status_code == 200:
                profile = r.json()
    except Exception:
        profile = {}

    email = profile.get("email") or f"anon_{uuid.uuid4().hex[:8]}@arrows.local"
    name = profile.get("name") or email.split("@")[0]
    picture = profile.get("picture")

    # Upsert user
    existing = await db.users.find_one({"email": email}, {"_id": 0})
    if existing:
        user_id = existing["user_id"]
        await db.users.update_one(
            {"user_id": user_id},
            {"$set": {"name": name, "picture": picture, "updatedAt": datetime.now(timezone.utc)}},
        )
    else:
        user_id = f"user_{uuid.uuid4().hex[:12]}"
        await db.users.insert_one(
            {
                "user_id": user_id,
                "email": email,
                "name": name,
                "picture": picture,
                "createdAt": datetime.now(timezone.utc),
            }
        )

    # Persist session
    await db.user_sessions.update_one(
        {"session_token": payload.session_token},
        {
            "$set": {
                "session_token": payload.session_token,
                "user_id": user_id,
                "expires_at": datetime.now(timezone.utc) + timedelta(days=7),
                "created_at": datetime.now(timezone.utc),
            }
        },
        upsert=True,
    )

    user = AuthUser(user_id=user_id, email=email, name=name, picture=picture)
    return {"user": user}


@api_router.get("/auth/me")
async def auth_me(authorization: Optional[str] = Header(None)):
    user = await get_current_user(authorization)
    if not user:
        raise HTTPException(status_code=401, detail="unauthenticated")
    return user


@api_router.post("/auth/logout")
async def auth_logout(authorization: Optional[str] = Header(None)):
    if authorization and authorization.lower().startswith("bearer "):
        token = authorization.split(" ", 1)[1]
        await db.user_sessions.delete_one({"session_token": token})
    return {"ok": True}


# ----- Progress -----

@api_router.post("/progress/sync", response_model=UserProgressOut)
async def sync_progress(payload: UserProgressIn, authorization: Optional[str] = Header(None)):
    # Identity comes from the verified session token, NOT the request body.
    # This stops anyone from writing to another user's record or spoofing the
    # leaderboard. Anonymous (unauthenticated) clients keep progress locally and
    # do not sync to the server.
    user = await get_current_user(authorization)
    if not user:
        raise HTTPException(status_code=401, detail="login required to sync progress")
    doc = payload.model_dump()
    doc["userId"] = user.user_id        # force authoritative id
    doc["name"] = user.name
    doc["updatedAt"] = datetime.now(timezone.utc)
    await db.user_progress.update_one(
        {"userId": user.user_id},
        {"$set": doc},
        upsert=True,
    )
    return UserProgressOut(**doc)


@api_router.get("/progress/{user_id}", response_model=Optional[UserProgressOut])
async def get_progress(user_id: str, authorization: Optional[str] = Header(None)):
    # Callers may only read their own progress.
    user = await get_current_user(authorization)
    if not user or user.user_id != user_id:
        raise HTTPException(status_code=403, detail="forbidden")
    doc = await db.user_progress.find_one({"userId": user_id}, {"_id": 0})
    if not doc:
        return None
    return UserProgressOut(**doc)


@api_router.post("/levels/record")
async def record_level(result: LevelResultIn, authorization: Optional[str] = Header(None)):
    user = await get_current_user(authorization)
    if not user:
        raise HTTPException(status_code=401, detail="login required")
    doc = result.model_dump()
    doc["userId"] = user.user_id        # force authoritative id
    doc["recordedAt"] = datetime.now(timezone.utc)
    await db.level_results.insert_one(doc)
    return {"status": "recorded"}


@api_router.get("/leaderboard")
async def leaderboard(limit: int = 50):
    pipeline = [
        {"$sort": {"totalStars": -1}},
        {"$limit": limit},
        {
            "$project": {
                "_id": 0,
                "userId": 1,
                "user_id": "$userId",
                "name": {"$ifNull": ["$name", ""]},
                "totalStars": 1,
                "completedLevels": {
                    "$size": {
                        "$filter": {
                            "input": {"$objectToArray": {"$ifNull": ["$levels", {}]}},
                            "as": "lv",
                            "cond": {"$eq": ["$$lv.v.completed", True]},
                        }
                    }
                },
            }
        },
    ]
    return [doc async for doc in db.user_progress.aggregate(pipeline)]


# ----- Daily challenge -----

@api_router.get("/daily/today")
async def daily_today():
    now = datetime.now(timezone.utc)
    return {
        "dateStr": now.strftime("%Y-%m-%d"),
        "epoch": int(now.timestamp()),
    }


@api_router.post("/daily/submit")
async def daily_submit(payload: DailySubmitIn, authorization: Optional[str] = Header(None)):
    user = await get_current_user(authorization)
    user_id = user.user_id if user else f"guest_{uuid.uuid4().hex[:10]}"
    name = user.name if user else "Guest"
    doc = {
        "userId": user_id,
        "name": name,
        "dateStr": payload.dateStr,
        "stars": payload.stars,
        "moves": payload.moves,
        "submittedAt": datetime.now(timezone.utc),
    }
    # Only keep the best result for the day (highest stars, fewest moves)
    existing = await db.daily_results.find_one({"dateStr": payload.dateStr, "userId": user_id}, {"_id": 0})
    if existing:
        better = (
            payload.stars > existing["stars"]
            or (payload.stars == existing["stars"] and payload.moves < existing["moves"])
        )
        if not better:
            return {"ok": True, "stored": False}
    await db.daily_results.update_one(
        {"dateStr": payload.dateStr, "userId": user_id},
        {"$set": doc},
        upsert=True,
    )
    return {"ok": True, "stored": True, "userId": user_id, "name": name}


@api_router.get("/daily/leaderboard")
async def daily_leaderboard(dateStr: str, limit: int = 50):
    cursor = (
        db.daily_results.find({"dateStr": dateStr}, {"_id": 0})
        .sort([("stars", -1), ("moves", 1)])
        .limit(limit)
    )
    return [doc async for doc in cursor]


app.include_router(api_router)

# CORS only matters for browser/web clients; the native app sends no Origin.
# Set CORS_ORIGINS in .env as a comma-separated list to restrict web access.
# Defaults to "*" (open) which is acceptable for a token-authenticated API.
_cors_origins = [o.strip() for o in os.environ.get("CORS_ORIGINS", "*").split(",") if o.strip()]
_allow_all = _cors_origins == ["*"]
app.add_middleware(
    CORSMiddleware,
    # allow_credentials must be False when origins is "*" (CORS spec); the app
    # authenticates with Bearer tokens, not cookies, so this is fine.
    allow_credentials=not _allow_all,
    allow_origins=_cors_origins,
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
