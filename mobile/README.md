# Pronunciation Master — Mobile (Expo)

**Phase:** 11 Part 11-5  
**Stack:** React Native 0.74 + Expo SDK 51 + Zustand + Axios + WatermelonDB

## Features

- **WatermelonDB** offline-first cache — analyses, users, subscriptions
- **Auto sync** — upload unsynced analyses on reconnect (`syncService.js`)
- **Zustand** global state (`useAppStore`) — user, token, tier, analysis history
- **Axios interceptors** — Bearer token auto-attach, 401/429/500/network errors
- Domain selection → STT Mission (expo-av + `/api/stt/transcribe`)
- **Gemma 4 Native Audio** — 녹음 UX (타이머, 재생, WAV 16kHz) → `/api/audio/analyze-native`
- Profile — subscription tier + server audio status
- Push notifications (expo-notifications, Phase 6)

## Quick Start

```bash
# Backend must be running
cd ../
docker compose up -d

# Smartphone: auto-configure LAN IP → mobile/.env
powershell -ExecutionPolicy Bypass -File scripts/setup-smartphone-access.ps1
# or: bash scripts/setup-smartphone-access.sh

cd mobile
npm install
cp .env.example .env   # or use script-generated .env

npm run start:lan      # physical device (Expo Go QR)
# npm run start:tunnel # if LAN blocked
```

## Smartphone Access

See **[docs/SMARTPHONE_ACCESS.md](../docs/SMARTPHONE_ACCESS.md)** for full guide.

| Method | URL / Command |
|--------|---------------|
| **Web PWA** (phone browser) | `http://<LAN-IP>:5173` |
| **Expo Go** (native app) | `npm run start:lan` + QR scan |
| **Backend health** | `http://<LAN-IP>:5000/api/health` |

## API URL by Environment

| Environment | EXPO_PUBLIC_API_URL |
|-------------|---------------------|
| iOS Simulator | `http://localhost:5000` |
| Android Emulator | `http://10.0.2.2:5000` |
| Physical device | `http://<LAN-IP>:5000` (use setup script) |

## Project Structure

```
mobile/
├── App.js                      # Auth bootstrap
├── src/
│   ├── navigation/AppNavigator.js
│   ├── screens/
│   │   LoginScreen.js
│   │   HomeScreen.js
│   │   MissionScreen.js        # STT + Scoring + AOMD
│   │   GemmaAudioScreen.js     # Native audio + RecordingUI
│   │   ProfileScreen.js
│   ├── components/
│   │   RecordingUI.js          # 타이머, 녹음/재생/분석 버튼
│   ├── utils/
│   │   audioConfig.js          # SAMPLE_RATE, MAX_RECORDING_SEC
│   │   wavEncoder.js           # WAV 헤더 검증
│   ├── store/
│   │   useAppStore.js          # Zustand global state
│   ├── hooks/
│   │   useApi.js               # API request hook
│   │   useOfflineData.js       # WatermelonDB live queries
│   ├── database/
│   │   index.js, schema.js
│   │   models/User.js, Analysis.js, Subscription.js
│   ├── services/
│   │   apiService.js           # Axios + analyzeNativeWithOffline
│   │   syncService.js          # Upload/download sync engine
│   │   localDbService.js       # Local DB helpers
│   │   authService.js          # login/register/logout
│   │   api.js                  # Legacy API wrappers (uses axios)
│   │   audioService.js         # 16kHz 녹음
│   │   sttService.js
│   │   notificationService.js
│   └── constants/theme.js
└── app.json
```

## Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| `EXPO_PUBLIC_API_URL` | `http://localhost:5000` | Backend API |
| `EXPO_PUBLIC_AUDIO_SAMPLE_RATE` | `16000` | Recording sample rate (Hz) |
| `EXPO_PUBLIC_AUDIO_MAX_DURATION` | `10000` | Max duration (ms) |
| `EXPO_PUBLIC_AUDIO_FORMAT` | `WAV` | Output format |
| `EXPO_PUBLIC_AUDIO_QUALITY` | `HIGH` | iOS recording quality |

## Emulator Test (GemmaAudioScreen)

```bash
npx expo start
# a = Android emulator | i = iOS simulator
```

1. Login → Home → **Native Audio Analysis**
2. **녹음 시작** → 타이머 `00:00 / 00:10` 증가 확인
3. **녹음 중지** → `⏸️ Stopped` + 검수 카드 표시
4. **▶️ 재생** → 녹음 검수
5. **✅ 분석** → `POST /api/audio/analyze-native` (base64 WAV)
6. **AOMD 피드백** 결과 카드 표시

## Test

```bash
bash ../scripts/test-phase11.sh
```

## Phase 11 Roadmap

| Part | Status |
|------|--------|
| 11-1 | ✅ Expo + Navigation + Native Audio screen |
| 11-2 | ✅ Recording UX + WAV 16kHz |
| 11-3 | ✅ Zustand + Axios interceptors |
| 11-4 | ✅ WatermelonDB offline |
| 11-5 | ✅ FCM / Expo Push |
| 11-6 | 🔄 EAS Dev Build — `docs/DEV_BUILD_ANDROID.md` |

See `PHASE11_ROADMAP.md` and `PHASE11_CODE_LOOP_PROMPTS.md`.

## Dev Build (Phase 11-6)

Expo Go 대신 SQLite 영구 DB를 쓰려면 **Development Build** APK를 설치하세요.

```powershell
powershell -ExecutionPolicy Bypass -File scripts/run-dev-build-prep.ps1
cd mobile
npx eas login
npx eas init
npm run build:dev:android
# 설치 후
npm run start:dev
```

상세: [`docs/DEV_BUILD_ANDROID.md`](../docs/DEV_BUILD_ANDROID.md) · iOS: [`docs/DEV_BUILD_IOS.md`](../docs/DEV_BUILD_IOS.md)
