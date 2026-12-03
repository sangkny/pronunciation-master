# Pronunciation Master — 실기기 베타 테스트

> **Phase:** 11-5 완료 (FCM + WatermelonDB 오프라인)  
> **환경:** WSL + Docker Desktop + Expo Go

---

## 사전 준비 (5분)

### 1. 스마트폰
- [ ] PC와 **같은 Wi-Fi** 연결
- [ ] [Expo Go](https://expo.dev/go) 설치 (App Store / Play Store)

### 2. PC — 한 번에 실행

```powershell
# 프로젝트 루트 (PowerShell)
docker compose up -d --build
powershell -ExecutionPolicy Bypass -File scripts/setup-smartphone-access.ps1 -OpenFirewall
```

```bash
# WSL — Docker (위 PowerShell 대신)
cd /mnt/d/sangkny/work/doc/external_activity/Learning-Languages/pronunciation-master
docker compose up -d --build
bash scripts/setup-smartphone-access.sh
```

### 3. 사전 점검

```bash
bash scripts/run-beta-test-prep.sh
```

출력된 **LAN IP**와 **exp://...:8081** URL을 메모하세요.

### 4. Expo 시작 (LAN) — **PowerShell 권장**

```powershell
cd mobile
npm install
npx expo start --lan -c
```

> **Expo Go**는 WatermelonDB SQLite 네이티브 모듈이 없어 **LokiJS(메모리) 어댑터**로 자동 전환됩니다.  
> 오프라인 DB는 앱 재시작 시 초기화될 수 있습니다. (Phase 11-6 dev build에서 SQLite 사용)

### 5. 스마트폰 연결
- Expo Go → **QR 코드 스캔**
- 또는 수동: `exp://<Windows-WiFi-IP>:8081`
- 앱 로드 **20–30초** 대기

---

## 테스트 체크리스트

| # | 항목 | Pass | 비고 |
|---|------|------|------|
| 1 | 로그인 화면 표시 | ☐ | |
| 2 | 계정 생성 / 로그인 성공 | ☐ | |
| 3 | Home → Native Audio Analysis 이동 | ☐ | |
| 4 | 녹음 시작 → 중지 → 재생 | ☐ | 마이크 권한 허용 |
| 5 | 분석 → AOMD 피드백 표시 | ☐ | |
| 6 | Profile → 분석 히스토리 | ☐ | |
| 7 | **비행기 모드** → 오프라인 분석 → 로컬 저장 | ☐ | synced: false |
| 8 | Wi-Fi 복구 → 자동 sync | ☐ | Profile unsynced → 0 |
| 9 | Profile → **Send test push** | ☐ | 실기기만 |
| 10 | Streak 표시 (Profile) | ☐ | |
| 11 | 로그아웃 → Login 화면 | ☐ | |

---

## 완료 기준

- ✓ 체크리스트 전부 통과
- ✓ 성능 이슈 없음 (녹음·분석 10초 이내 응답)
- ✓ 네트워크 전환 안정적
- ✓ 푸시 알림 정상 (9번)

---

## 문제 해결

| 증상 | 해결 |
|------|------|
| QR 스캔 후 로딩 실패 | PC/Phone 같은 Wi-Fi, 방화벽 8081 확인 |
| API 연결 실패 | `mobile/.env` → `EXPO_PUBLIC_API_URL=http://<WiFi-IP>:5000` |
| `172.x` IP 사용됨 | `setup-smartphone-access.ps1` 재실행 (Windows Wi-Fi IP) |
| 분석 실패 | `docker compose ps` → backend running, `curl http://localhost:5000/api/health` |
| 푸시 미수신 | 실기기 필수, Expo Go에서 알림 권한 허용 |

---

---

## 베타 통과 후 → Phase 11-6

Expo Go 베타(#1–#11) 완료 후 **Android Dev Build**로 전환:

→ [`DEV_BUILD_ANDROID.md`](./DEV_BUILD_ANDROID.md)

```powershell
powershell -ExecutionPolicy Bypass -File scripts/run-dev-build-prep.ps1
cd mobile && npx eas login && npx eas init && npm run build:dev:android
```

Generated: 2026-09-10 | Phase 11 Beta
