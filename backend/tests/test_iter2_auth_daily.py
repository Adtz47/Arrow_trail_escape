"""Iteration 2 backend tests: auth, daily challenge, leaderboard name field."""
import uuid
import pytest
from datetime import datetime, timezone


# ---------- Auth ----------
class TestAuth:
    @pytest.fixture(scope="class")
    def session_token(self):
        return f"TEST_tok_{uuid.uuid4().hex}"

    def test_auth_session_creates_anon_user(self, api_client, base_url, session_token):
        r = api_client.post(
            f"{base_url}/api/auth/session",
            json={"session_token": session_token},
        )
        assert r.status_code == 200, r.text
        data = r.json()
        assert "user" in data
        user = data["user"]
        assert user["user_id"].startswith("user_")
        # session-data lookup will likely fail -> anon_*@arrows.local fallback
        assert "@" in user["email"]
        assert user["name"]

    def test_auth_session_requires_token(self, api_client, base_url):
        r = api_client.post(f"{base_url}/api/auth/session", json={"session_token": ""})
        assert r.status_code == 400

    def test_auth_me_with_valid_token(self, api_client, base_url, session_token):
        r = api_client.get(
            f"{base_url}/api/auth/me",
            headers={"Authorization": f"Bearer {session_token}"},
        )
        assert r.status_code == 200, r.text
        data = r.json()
        assert data["user_id"].startswith("user_")
        assert "@" in data["email"]

    def test_auth_me_without_token_401(self, api_client, base_url):
        r = api_client.get(f"{base_url}/api/auth/me")
        assert r.status_code == 401

    def test_auth_me_invalid_token_401(self, api_client, base_url):
        r = api_client.get(
            f"{base_url}/api/auth/me",
            headers={"Authorization": "Bearer not-a-real-token-xyz"},
        )
        assert r.status_code == 401

    def test_auth_logout(self, api_client, base_url, session_token):
        r = api_client.post(
            f"{base_url}/api/auth/logout",
            headers={"Authorization": f"Bearer {session_token}"},
        )
        assert r.status_code == 200
        assert r.json() == {"ok": True}

        # After logout, /me should 401
        r2 = api_client.get(
            f"{base_url}/api/auth/me",
            headers={"Authorization": f"Bearer {session_token}"},
        )
        assert r2.status_code == 401


# ---------- Daily challenge ----------
class TestDaily:
    @pytest.fixture(scope="class")
    def session_token(self):
        # create a fresh authed user for daily submissions
        return f"TEST_daily_tok_{uuid.uuid4().hex}"

    def test_daily_today(self, api_client, base_url):
        r = api_client.get(f"{base_url}/api/daily/today")
        assert r.status_code == 200
        data = r.json()
        assert "dateStr" in data and "epoch" in data
        # Validate dateStr format YYYY-MM-DD
        datetime.strptime(data["dateStr"], "%Y-%m-%d")
        assert isinstance(data["epoch"], int)

    def test_daily_submit_anonymous(self, api_client, base_url):
        date_str = datetime.now(timezone.utc).strftime("%Y-%m-%d")
        r = api_client.post(
            f"{base_url}/api/daily/submit",
            json={"dateStr": date_str, "stars": 2, "moves": 4},
        )
        assert r.status_code == 200, r.text
        data = r.json()
        assert data.get("ok") is True
        assert "stored" in data

    def test_daily_submit_authed_and_replace_with_better(
        self, api_client, base_url, session_token
    ):
        # Ensure user/session exist
        s = api_client.post(
            f"{base_url}/api/auth/session", json={"session_token": session_token}
        )
        assert s.status_code == 200
        date_str = datetime.now(timezone.utc).strftime("%Y-%m-%d")
        headers = {"Authorization": f"Bearer {session_token}"}

        # First submission
        r1 = api_client.post(
            f"{base_url}/api/daily/submit",
            json={"dateStr": date_str, "stars": 1, "moves": 6},
            headers=headers,
        )
        assert r1.status_code == 200
        assert r1.json()["stored"] is True

        # Worse result -> stored=False
        r2 = api_client.post(
            f"{base_url}/api/daily/submit",
            json={"dateStr": date_str, "stars": 1, "moves": 9},
            headers=headers,
        )
        assert r2.status_code == 200
        assert r2.json()["stored"] is False

        # Better result -> stored=True
        r3 = api_client.post(
            f"{base_url}/api/daily/submit",
            json={"dateStr": date_str, "stars": 3, "moves": 2},
            headers=headers,
        )
        assert r3.status_code == 200
        assert r3.json()["stored"] is True

    def test_daily_leaderboard_sorted(self, api_client, base_url):
        date_str = datetime.now(timezone.utc).strftime("%Y-%m-%d")
        r = api_client.get(f"{base_url}/api/daily/leaderboard?dateStr={date_str}")
        assert r.status_code == 200
        data = r.json()
        assert isinstance(data, list)
        # If any rows, sort order: stars DESC, moves ASC
        for i in range(1, len(data)):
            a, b = data[i - 1], data[i]
            assert a["stars"] > b["stars"] or (
                a["stars"] == b["stars"] and a["moves"] <= b["moves"]
            )
        # Each row has required fields
        for row in data:
            assert "userId" in row
            assert "stars" in row
            assert "moves" in row


# ---------- Leaderboard name ----------
class TestLeaderboardName:
    def test_leaderboard_includes_name(self, api_client, base_url):
        # Create an authed user so sync picks up the name
        session_token = f"TEST_lb_name_{uuid.uuid4().hex}"
        s = api_client.post(
            f"{base_url}/api/auth/session", json={"session_token": session_token}
        )
        assert s.status_code == 200
        user = s.json()["user"]
        uid = user["user_id"]

        # Sync some progress (authed -> name gets attached)
        api_client.post(
            f"{base_url}/api/progress/sync",
            json={
                "userId": uid,
                "coins": 100,
                "hints": 3,
                "totalStars": 12,
                "levels": {
                    "1": {"levelId": 1, "stars": 3, "bestMoves": 1, "completed": True},
                    "2": {"levelId": 2, "stars": 3, "bestMoves": 1, "completed": True},
                    "3": {"levelId": 3, "stars": 3, "bestMoves": 1, "completed": True},
                    "4": {"levelId": 4, "stars": 3, "bestMoves": 1, "completed": True},
                },
            },
            headers={"Authorization": f"Bearer {session_token}"},
        )

        r = api_client.get(f"{base_url}/api/leaderboard?limit=50")
        assert r.status_code == 200
        rows = r.json()
        assert isinstance(rows, list)
        match = next((row for row in rows if row.get("userId") == uid or row.get("user_id") == uid), None)
        assert match is not None, "Synced user must appear in leaderboard"
        assert "name" in match
        # name should be populated since user was authed
        assert match["name"]
