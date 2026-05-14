"""End-to-end tests for the Arrows Puzzle Escape backend API."""
import uuid
import pytest


# ---------- Health ----------
class TestHealth:
    def test_root(self, api_client, base_url):
        r = api_client.get(f"{base_url}/api/")
        assert r.status_code == 200
        data = r.json()
        assert data.get("status") == "ok"
        assert data.get("app") == "Arrows Puzzle Escape"

    def test_health_db_connected(self, api_client, base_url):
        r = api_client.get(f"{base_url}/api/health")
        assert r.status_code == 200
        data = r.json()
        assert data == {"status": "healthy", "db": "connected"}


# ---------- Progress sync ----------
class TestProgress:
    @pytest.fixture(scope="class")
    def user_id(self):
        return f"TEST_user_{uuid.uuid4().hex[:8]}"

    def test_get_unknown_user_returns_null(self, api_client, base_url):
        uid = f"TEST_missing_{uuid.uuid4().hex[:6]}"
        r = api_client.get(f"{base_url}/api/progress/{uid}")
        assert r.status_code == 200
        # FastAPI returns JSON null when None
        assert r.json() is None

    def test_sync_creates_progress(self, api_client, base_url, user_id):
        payload = {
            "userId": user_id,
            "coins": 165,
            "hints": 3,
            "totalStars": 3,
            "levels": {
                "1": {"levelId": 1, "stars": 3, "bestMoves": 1, "completed": True}
            },
        }
        r = api_client.post(f"{base_url}/api/progress/sync", json=payload)
        assert r.status_code == 200, r.text
        data = r.json()
        assert data["userId"] == user_id
        assert data["coins"] == 165
        assert data["totalStars"] == 3
        assert "1" in data["levels"]
        assert data["levels"]["1"]["stars"] == 3

    def test_get_after_sync(self, api_client, base_url, user_id):
        r = api_client.get(f"{base_url}/api/progress/{user_id}")
        assert r.status_code == 200
        data = r.json()
        assert data is not None
        assert data["userId"] == user_id
        assert data["coins"] == 165
        assert data["levels"]["1"]["completed"] is True

    def test_sync_upserts_progress(self, api_client, base_url, user_id):
        payload = {
            "userId": user_id,
            "coins": 230,
            "hints": 4,
            "totalStars": 5,
            "levels": {
                "1": {"levelId": 1, "stars": 3, "bestMoves": 1, "completed": True},
                "2": {"levelId": 2, "stars": 2, "bestMoves": 2, "completed": True},
            },
        }
        r = api_client.post(f"{base_url}/api/progress/sync", json=payload)
        assert r.status_code == 200

        # verify GET reflects update
        r2 = api_client.get(f"{base_url}/api/progress/{user_id}")
        data = r2.json()
        assert data["coins"] == 230
        assert data["totalStars"] == 5
        assert "2" in data["levels"]

    def test_sync_missing_userid_rejected(self, api_client, base_url):
        r = api_client.post(
            f"{base_url}/api/progress/sync",
            json={"userId": "", "coins": 0, "hints": 0, "totalStars": 0, "levels": {}},
        )
        # Pydantic accepts empty string; server raises HTTPException 400 explicitly
        assert r.status_code in (400, 422)


# ---------- Level records ----------
class TestLevelRecord:
    def test_record_level(self, api_client, base_url):
        payload = {
            "userId": f"TEST_rec_{uuid.uuid4().hex[:6]}",
            "levelId": 1,
            "stars": 3,
            "movesUsed": 1,
            "coinsEarned": 65,
        }
        r = api_client.post(f"{base_url}/api/levels/record", json=payload)
        assert r.status_code == 200
        assert r.json() == {"status": "recorded"}

    def test_record_level_validation(self, api_client, base_url):
        # missing required fields
        r = api_client.post(f"{base_url}/api/levels/record", json={"userId": "x"})
        assert r.status_code == 422


# ---------- Leaderboard ----------
class TestLeaderboard:
    def test_leaderboard_returns_list(self, api_client, base_url):
        # ensure at least one user exists
        uid = f"TEST_lb_{uuid.uuid4().hex[:6]}"
        api_client.post(
            f"{base_url}/api/progress/sync",
            json={
                "userId": uid,
                "coins": 100,
                "hints": 3,
                "totalStars": 9,
                "levels": {
                    "1": {"levelId": 1, "stars": 3, "bestMoves": 1, "completed": True},
                    "2": {"levelId": 2, "stars": 3, "bestMoves": 1, "completed": True},
                    "3": {"levelId": 3, "stars": 3, "bestMoves": 1, "completed": True},
                },
            },
        )
        r = api_client.get(f"{base_url}/api/leaderboard?limit=10")
        assert r.status_code == 200, r.text
        data = r.json()
        assert isinstance(data, list)
        if data:
            entry = data[0]
            assert "userId" in entry
            assert "totalStars" in entry
            assert "completedLevels" in entry
            # sort order desc by totalStars
            stars = [e["totalStars"] for e in data]
            assert stars == sorted(stars, reverse=True)
