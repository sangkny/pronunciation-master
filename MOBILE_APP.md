# MOBILE_APP.md — React Native (Expo) 모바일 앱

## 개요

`mobile/` 폴더의 Expo React Native 앱. Web 백엔드 API(`:5000`)를 공유합니다.

**Phase 11:** Zustand · Axios · WatermelonDB 오프라인 · Gemma Native Audio 녹음 UX

## 실행 방법

```bash
# 1. Backend
docker compose up -d

# 2. LAN IP → mobile/.env (실기기 필수)
powershell -ExecutionPolicy Bypass -File scripts/setup-smartphone-access.ps1

# 3. Expo
cd mobile
npm install
npm run start:lan    # 실기기 — Expo Go QR
# npm run start:tunnel  # LAN 불가 시
```

## 환경변수

```
EXPO_PUBLIC_API_URL=http://<PC-LAN-IP>:5000
```

| 환경 | URL |
|------|-----|
| iOS Simulator | `http://localhost:5000` |
| Android Emulator | `http://10.0.2.2:5000` |
| **실기기** | `http://<LAN-IP>:5000` |

> `localhost`는 실기기에서 PC를 가리키지 않습니다. 반드시 LAN IP 사용.

## Expo 포트 (PORT-ALLOCATION.md)

| 포트 | 용도 |
|------|------|
| 8081 | Metro bundler |
| 19000–19002 | Expo Dev Tools |

Windows 방화벽: `setup-smartphone-access.ps1 -OpenFirewall`

## 문서

- [docs/SMARTPHONE_ACCESS.md](./docs/SMARTPHONE_ACCESS.md)
- [mobile/README.md](./mobile/README.md)

---

Generated: 2026-09-07 | Phase 11 Mobile
