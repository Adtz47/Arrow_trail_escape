# Arrows Puzzle Escape - PRD (v2)

## Overview
A neon-themed grid-based puzzle game built with React Native/Expo. Players tap arrow tiles to fire them in their pointed direction, creating chain reactions that clear the board. Now with daily challenges, cloud sync, leaderboards, and Google sign-in.

## Tech Stack
- **Frontend:** Expo Router, Reanimated, expo-av (audio), expo-secure-store (auth tokens), expo-haptics, expo-linear-gradient
- **Backend:** FastAPI + MongoDB (Motor async), httpx for OAuth lookup
- **Auth:** Emergent-managed Google OAuth (auth.emergentagent.com)
- **State:** AsyncStorage local-first + cloud sync on level completion

## Game Mechanics
Same chain-reaction rules — tap arrow → fires in pointed direction → triggers arrows in line of sight (BFS wave-by-wave). Win = clear all arrows.

## Screens
1. **Home (`/`)** — animated hero, profile/sign-in chip, Play, Levels, Shop, **Daily tile**, **Leaderboard tile**, settings
2. **Login (`/login`)** — Continue with Google + Play as Guest
3. **Levels (`/levels`)** — 50-level bento grid (handcrafted 1-30 + procedurally generated 31-50)
4. **Game (`/game?levelId=N&daily=0|1`)** — board, HUD, restart/hint, modals; daily mode submits to leaderboard
5. **Daily (`/daily`)** — date-seeded procedural challenge, daily leaderboard
6. **Leaderboard (`/leaderboard`)** — global top-50 by stars
7. **Settings (`/settings`)** — auth card, sound/music/haptics, how-to, reset
8. **Shop (`/shop`)** — hint/coin packs, simulated rewarded ads

## Backend Endpoints (`/api`)
- `GET /health`, `GET /`
- `GET /config/auth` — exposes which auth provider is active (custom Google OAuth if env vars are set, otherwise Emergent fallback)
- **Auth:** `POST /auth/session`, `GET /auth/me`, `POST /auth/logout`
- **Progress:** `POST /progress/sync`, `GET /progress/{userId}`
- **Levels:** `POST /levels/record`, `GET /leaderboard?limit=50`
- **Daily:** `GET /daily/today`, `POST /daily/submit`, `GET /daily/leaderboard?dateStr=YYYY-MM-DD`

## Data Models
- `users` — user_id, email, name, picture, createdAt
- `user_sessions` — session_token (PK), user_id, expires_at (TTL index, 7 days)
- `user_progress` — userId (PK), coins, hints, totalStars, levels, name, updatedAt
- `daily_results` — (dateStr, userId) compound PK, name, stars, moves, submittedAt
- `level_results` — userId, levelId, stars, movesUsed, coinsEarned, recordedAt

## Procedural Level Generator (`src/game/levelGenerator.ts`)
- Mulberry32 deterministic PRNG seeded by string hash
- Builds solvable puzzles by placing chains of arrows along lines of fire
- Greedy solver verifies solvability post-generation
- `dailyLevel(YYYY-MM-DD)` — deterministic per-day challenge
- `buildExtendedLevels(31, 20)` — pre-generated levels 31-50 at module load

## Audio (`src/audio/sounds.ts`)
- Loads SFX (tap/fire/win/lose/hint/star) + ambient music from Pixabay CDN
- Gracefully no-ops if network unreachable
- Honors sound/music toggles from settings in real time

## Auth Flow
1. User taps "Continue with Google" → opens `https://auth.emergentagent.com/?redirect=<app>` in WebBrowser
2. After consent, redirect URL has `#session_id=...`
3. Frontend exchanges session_id at `demobackend.emergentagent.com/auth/v1/env/oauth/session-data` → session_token
4. POST /api/auth/session with token → backend upserts user + persists session (7-day TTL)
5. Token stored in expo-secure-store; subsequent calls send `Authorization: Bearer <token>`

## Test Coverage
- Backend pytest: 21/21 (10 iter1 + 11 iter2: auth, daily, leaderboard)
- Frontend E2E: home, daily, leaderboard, settings, login, levels (1-50), game flow

## Monetization (Simulated)
- Rewarded ads → hints/coins (Alert + setTimeout placeholder)
- Coin packs → hint bundles
- Daily reward placeholder

## Smart Enhancement
- Daily challenge + leaderboard = persistent retention loop (one fresh puzzle every 24h drives daily opens; leaderboard competition creates social pressure to log in via Google for credited rank).
main only as a level-completion reward currency

## Google OAuth Production Setup
Developers can deploy with their own Google Cloud project by setting these in `/app/backend/.env`:
```
GOOGLE_OAUTH_CLIENT_ID="<your client id>"
GOOGLE_OAUTH_CLIENT_SECRET="<your client secret>"
GOOGLE_OAUTH_REDIRECT_URI="https://yourdomain.com/auth/callback"
```
When all three are set, `/api/config/auth` reports `provider: "google_oauth"` so the frontend can switch to the custom flow. Empty values fall back to the Emergent-managed flow which works out of the box.

## Smart Enhancement
- Daily challenge + leaderboard = persistent retention loop (one fresh puzzle every 24h drives daily opens; leaderboard competition creates social pressure to log in via Google for credited rank).
