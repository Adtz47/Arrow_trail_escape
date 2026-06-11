# Arrow Trail Escape — Project Documentation

Last updated: 2026-05-22

A single-player arrow-chain puzzle game (Expo / React Native) with a FastAPI + MongoDB
backend, AdMob ads, and Google Play as the target. This document records everything that
has been set up so we don't have to re-derive it.

---

## 1. App identity

| Item | Value |
|---|---|
| App name | **Arrow Trail Escape** |
| Android package | `com.analiveagency.arrowgama` (permanent — never change after publishing) |
| iOS bundle id | `com.analiveagency.arrowgama` |
| Version | `1.0.0` (`versionCode: 1`) |
| Config file | `frontend/app.json` |
| Repo | `github.com/jatinsingharoy-ctrl/arrowgama` (branch `main`) |

Icons/splash were replaced (Emergent branding removed). Source art:
`frontend/assets/images/Arrow Trail Escape.PNG`. Generated assets: `icon.png`,
`adaptive-icon.png`, `splash-image.png`, `favicon.png`.

---

## 2. Backend (LIVE)

- **Public URL:** https://arrowgama.analiveagency.com
- **Health check:** https://arrowgama.analiveagency.com/api/health → `{"status":"healthy","db":"connected"}`
- **Framework:** FastAPI (`backend/server.py`), served by uvicorn.
- **Host:** CloudPanel VPS at `185.172.64.93`
  - Site user: `analiveagency-arrowgama`
  - App dir: `/home/analiveagency-arrowgama/htdocs/arrowgama.analiveagency.com/backend`
  - App port: `8092` (CloudPanel nginx reverse-proxies the domain → 127.0.0.1:8092)
  - SSL: Let's Encrypt (auto-renews)
- **Process management:** systemd service `arrowgama-api`
  - Unit file (template): `backend/deploy/arrowgama-api.service`
  - Restart: `sudo systemctl restart arrowgama-api`
  - Logs: `sudo journalctl -u arrowgama-api -f`

### Database — MongoDB Atlas
- Cluster: `Cluster0` (shared with other apps), host `cluster0.mhu072n.mongodb.net`
- Database name: `arrowgama` (isolated from other apps' data; auto-created on first write)
- Connection string lives ONLY in `backend/.env` on the server (gitignored). Template:
  `backend/.env.example`.
- The VPS IP is whitelisted in Atlas → Network Access.

### Env vars (`backend/.env`)
```
MONGO_URL=mongodb+srv://<user>:<password>@cluster0.mhu072n.mongodb.net/?appName=Cluster0
DB_NAME=arrowgama
CORS_ORIGINS=*
```

### Deploy / update the backend
1. Edit code locally.
2. Upload (manual, from Mac): rsync the `backend/` folder to the app dir
   (exclude `venv`, `__pycache__`, `.env`).
3. On the server (root): `systemctl restart arrowgama-api`, then curl the health endpoint.

### Security fixes applied
- `/progress/sync` and `/levels/record` now REQUIRE a valid session token and force the
  `userId` from that token (previously trusted the client body → leaderboard could be
  spoofed / other users' progress overwritten).
- `/progress/{user_id}` only returns the caller's own data.
- CORS is env-driven (`CORS_ORIGINS`), not hard-coded `*` with credentials.
- `requirements.txt` trimmed to only used packages (removed pandas/numpy/boto3/
  emergentintegrations etc.; added the missing `httpx`).

---

## 3. Authentication

- **Google Sign-In is ENABLED** but routes through Emergent's servers
  (`auth.emergentagent.com` + `demobackend.emergentagent.com`) — see
  `frontend/src/auth/AuthContext.tsx`.
- Guest play is also available (no login required).
- **Known limitation / future work:** this is a third-party dependency, not our own
  Google OAuth. For full control, replace it with our own Google Cloud OAuth client +
  implement the token exchange in the backend (`/config/auth` hooks exist; exchange not
  built). Visual Emergent branding is fully removed regardless.

---

## 4. AdMob (ads)

- **App ID:** `ca-app-pub-8465557114131765~8663207231` (in `app.json` via the
  `react-native-google-mobile-ads` plugin)
- **Rewarded unit (hints):** `ca-app-pub-8465557114131765/6168528537`
  - File: `frontend/src/ads/rewarded.ts`
  - Used in the Shop ("watch ad → get hints") and the in-game Hint button when out of hints.
  - There are **no free starting hints** (`hints: 0`); a hint always requires watching a
    rewarded ad (or spending stocked hints earned in the shop).
- **Interstitial unit (between levels):** `ca-app-pub-8465557114131765/4404322043`
  - File: `frontend/src/ads/interstitial.ts`
  - Shown on every "Next level" advance.
- **Behavior:** ads are preloaded at app start and after each use (instant show), and
  concurrent taps are de-duped so only one ad ever plays. Rewarded hint is revealed the
  moment the reward is earned.
- **Test vs real ads:** Google TEST ad units are used automatically when `__DEV__` is true
  OR when the build sets `EXPO_PUBLIC_USE_TEST_ADS=true`. The production build (without that
  flag) uses the real unit IDs. NEVER tap your own real ads (AdMob policy violation).
- **app-ads.txt:** `release/app-ads.txt` — must be hosted at
  `https://analiveagency.com/app-ads.txt`.

---

## 5. UI / Theme

- Light theme (white background, blue "Level N" title, circular white back/restart buttons,
  white puzzle card, **solid black arrows**, decorative hearts row). Palette is centralized
  in `frontend/src/theme.ts` (`COLORS`).
- **Hearts are decorative only** — they do not change gameplay.
- Gameplay, scoring, and lose conditions are UNCHANGED from the original.

---

## 6. Build & signing (Android)

- **Release keystore (CRITICAL — back up offline):**
  - `release/arrowgama-upload.keystore` (also copied as `release/keystore.jks`)
  - Alias: `arrowgama`; passwords in `release/KEYSTORE_CREDENTIALS.txt`
  - The entire `release/` folder is gitignored. **If lost, the app can never be updated on
    Google Play.** Save it to a password manager + offline backup.
- **Gradle signing:** `frontend/android/app/build.gradle` reads keystore creds from env vars
  (`ARROWGAMA_STORE_FILE`, `ARROWGAMA_STORE_PASSWORD`, `ARROWGAMA_KEY_ALIAS`,
  `ARROWGAMA_KEY_PASSWORD`). If they're unset it falls back to the debug key.

### Build a TEST APK (test ads, installable directly)
```
cd frontend && CI=1 npx expo prebuild --platform android --clean   # only if native config changed
cd frontend/android
export ANDROID_HOME=$HOME/Library/Android/sdk
export ARROWGAMA_STORE_FILE=/Users/adityagour/arrowgama/release/arrowgama-upload.keystore
export ARROWGAMA_KEY_ALIAS=arrowgama
export ARROWGAMA_STORE_PASSWORD="<from KEYSTORE_CREDENTIALS.txt>"
export ARROWGAMA_KEY_PASSWORD="<same>"
export EXPO_PUBLIC_USE_TEST_ADS=true
./gradlew assembleRelease
# output: frontend/android/app/build/outputs/apk/release/app-release.apk
```

### Build the PRODUCTION AAB (real ads, for Play upload)
Same as above but **omit** `EXPO_PUBLIC_USE_TEST_ADS` and run:
```
./gradlew bundleRelease
# output: frontend/android/app/build/outputs/bundle/release/app-release.aab
```

Latest test APK is copied to `release/ArrowTrailEscape-test.apk`.

---

## 7. Frontend env

`frontend/.env`:
```
EXPO_PUBLIC_BACKEND_URL=https://arrowgama.analiveagency.com
```
(`EXPO_PUBLIC_*` vars are baked into the build at compile time.)

---

## 8. What's REMAINING before / for Play Store launch

1. **Rebuild the production `.aab`** (without the test-ads flag) once UI is finalized, and
   upload it. The current `release/*.aab` may be stale.
2. **Host `app-ads.txt`** at `https://analiveagency.com/app-ads.txt`.
3. **Google Play Developer account** ($25 one-time).
4. **Privacy policy** — required (app shows ads + collects Advertising ID, and has Google
   sign-in). Needs a public URL, e.g. `https://analiveagency.com/arrow-trail-escape/privacy`.
5. **Data Safety form** — declare: collects Advertising ID (via AdMob, purpose:
   advertising); if sign-in used, collects email/account.
6. **Store listing** — short & full description, screenshots (min 2 phone), feature graphic
   (1024×500), hi-res icon (512×512).
7. **Content rating** questionnaire (puzzle game → likely Everyone).
8. **Test the signed build on a real device** before publishing.
9. **(Future) Replace Emergent auth** with our own Google OAuth for full control.
10. **Commit the code** — many changes are currently uncommitted on `main`.

---

## 9. Key file map

| Area | Path |
|---|---|
| Backend app | `backend/server.py` |
| Backend env template | `backend/.env.example` |
| systemd unit | `backend/deploy/arrowgama-api.service` |
| App config (name/pkg/plugins) | `frontend/app.json` |
| Theme/colors | `frontend/src/theme.ts` |
| Rewarded ads | `frontend/src/ads/rewarded.ts` |
| Interstitial ads | `frontend/src/ads/interstitial.ts` |
| Auth (Emergent) | `frontend/src/auth/AuthContext.tsx` |
| Game screen | `frontend/app/game.tsx` |
| Shop (ad → hints) | `frontend/app/(tabs)/shop.tsx` |
| Gradle signing | `frontend/android/app/build.gradle` |
| Keystore + creds | `release/` (gitignored) |
| app-ads.txt | `release/app-ads.txt` |
