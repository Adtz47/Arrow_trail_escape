from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field
from typing import List, Dict, Optional
import uuid
from datetime import datetime, timezone


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

app = FastAPI(title="Arrows Puzzle Escape API")
api_router = APIRouter(prefix="/api")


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


class LeaderboardEntry(BaseModel):
    userId: str
    totalStars: int
    completedLevels: int


# ---------- Routes ----------

@api_router.get("/")
async def root():
    return {"app": "Arrows Puzzle Escape", "status": "ok"}


@api_router.get("/health")
async def health():
    try:
        await db.command("ping")
        return {"status": "healthy", "db": "connected"}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@api_router.post("/progress/sync", response_model=UserProgressOut)
async def sync_progress(payload: UserProgressIn):
    """Upsert the user's progress (cloud backup)."""
    if not payload.userId:
        raise HTTPException(status_code=400, detail="userId required")
    doc = payload.model_dump()
    doc["updatedAt"] = datetime.now(timezone.utc)
    await db.user_progress.update_one(
        {"userId": payload.userId},
        {"$set": doc},
        upsert=True,
    )
    return UserProgressOut(**doc)


@api_router.get("/progress/{user_id}", response_model=Optional[UserProgressOut])
async def get_progress(user_id: str):
    doc = await db.user_progress.find_one({"userId": user_id}, {"_id": 0})
    if not doc:
        return None
    return UserProgressOut(**doc)


@api_router.post("/levels/record")
async def record_level(result: LevelResultIn):
    """Record a level completion. Updates leaderboard stats."""
    doc = result.model_dump()
    doc["recordedAt"] = datetime.now(timezone.utc)
    await db.level_results.insert_one(doc)
    return {"status": "recorded"}


@api_router.get("/leaderboard", response_model=List[LeaderboardEntry])
async def leaderboard(limit: int = 20):
    pipeline = [
        {"$sort": {"totalStars": -1}},
        {"$limit": limit},
        {
            "$project": {
                "_id": 0,
                "userId": 1,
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
    cursor = db.user_progress.aggregate(pipeline)
    return [LeaderboardEntry(**doc) async for doc in cursor]


app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=["*"],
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
