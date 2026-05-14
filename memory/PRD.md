# Arrows Puzzle Escape - PRD

## Overview
A neon-themed grid-based puzzle game built with React Native/Expo. Players tap arrow tiles to fire them in their pointed direction, creating chain reactions that clear the board.

## Tech Stack
- **Frontend:** Expo Router (React Native), Reanimated, expo-linear-gradient, expo-haptics, AsyncStorage
- **Backend:** FastAPI + MongoDB (Motor async driver)
- **State:** AsyncStorage local-first + optional cloud sync

## Game Mechanics
- Each level has a grid (4×4, 5×5, or 6×6) with arrows pointing in 4 directions.
- Tapping an arrow fires it; arrows in its path trigger too (chain reaction, BFS wave-by-wave).
- Win = clear all arrows. Lose = exhaust max moves.
- 3-star rating: stars = 3 if movesUsed ≤ optimal, 2 if optimal+1, else 1.
- Reward: 20 + 15 × stars coins per clear.

## Screens
1. **Home (`/`)** — animated neon title, Play CTA, level chips, settings/shop entry
2. **Level Select (`/levels`)** — bento grid of 30 levels, stars/lock state
3. **Gameplay (`/game?levelId=N`)** — board, HUD, restart/hint, pause/win/lose modals
4. **Settings (`/settings`)** — sound, music, haptics, how-to-play, reset
5. **Shop (`/shop`)** — hint/coin packs (simulated rewarded ads, coin spend)

## Backend Endpoints (`/api`)
- `GET /` — service info
- `GET /health` — DB ping
- `POST /progress/sync` — upsert user progress
- `GET /progress/{userId}` — fetch progress
- `POST /levels/record` — record a level completion
- `GET /leaderboard` — top players by stars

## Data Models
- `UserProgress`: userId, coins, hints, totalStars, levels (map), settings flags
- `LevelProgress`: levelId, stars, bestMoves, completed
- `LevelDef` (frontend constant): id, size, arrows[], maxMoves, optimalMoves, name

## Levels
30 handcrafted levels, difficulty curves from 4×4 single-chain tutorials to 6×6 multi-tap puzzles.

## Monetization (Simulated)
- Rewarded ads → +hints / +coins (cooldown gated)
- Coin packs convert coins → hint bundles
- Daily reward placeholder

## Auth
None — local-first random userId generated on first launch.
