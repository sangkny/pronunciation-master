# Android Dev Build — Phase 11-6

> **목표:** Expo Go 대신 **Development Build** 설치 → WatermelonDB **SQLite** 영구 저장 + 네이티브 모듈 안정화

Expo Go는 `WMDatabaseBridge`가 없어 LokiJS(메모리)만 사용합니다. Dev Build에서는 SQLite가 활성화됩니다.

---

## 사전 조건

- [ ] Android 실기기 (USB 디버깅 또는 APK sideload)
- [ ] [Expo 계정](https://expo.dev/signup) (EAS Build 무료 티어)
- [ ] PC: Docker backend `:5000` 실행 중
- [ ] `mobile/.env` — `EXPO_PUBLIC_API_URL=http://<Windows-WiFi-IP>:5000`

```powershell
docker compose up -d --build
powershell -ExecutionPolicy Bypass -File scripts/setup-smartphone-access.ps1 -OpenFirewall
powershell -ExecutionPolicy Bypass -File scripts/run-dev-build-prep.ps1
```

---

## 1. EAS CLI 로그인 & 프로젝트 연결

```powershell
cd mobile
npm install
npx eas login
npx eas init
```

`eas init` 후 `app.config.js`의 `extra.eas.projectId`가 UUID로 설정됩니다.

---

## 2. LAN API URL을 빌드에 포함

Dev Build APK는 `.env`의 API URL이 **빌드 시점**에 번들됩니다.

```powershell
# mobile/.env 확인
Get-Content .env
# EXPO_PUBLIC_API_URL=http://192.168.0.12:5000
```

Wi-Fi IP가 바뀌면 `.env` 수정 후 **재빌드**하세요.

EAS 클라우드 빌드 시 로컬 `.env`를 쓰려면:

```powershell
npx eas env:create --name EXPO_PUBLIC_API_URL --value "http://192.168.0.12:5000" --environment development --visibility plaintext
```

---

## 3. Development APK 빌드

```powershell
cd mobile
npm run build:dev:android
```

- EAS 대시보드에서 빌드 진행률 확인
- 완료 후 **APK 다운로드** 링크 제공

---

## 4. Metro 연결

### A. 실기기 (권장 — 마이크·푸시 테스트)

1. APK 설치 (Play Protect 경고 시 «그래도 설치»)
2. PC와 **같은 Wi-Fi**
3. Metro:

```powershell
cd mobile
npm run start:dev
```

4. Dev Build → `exp://192.168.0.12:8081` (본인 PC Wi-Fi IP로 교체)

> `http://` ❌ — 반드시 **`exp://`** 프로토콜

### B. Android 에뮬레이터

에러 예: `failed to connect to 192.168.0.12:8081 from 10.0.2.15`  
→ 소스 `10.0.2.15` = **에뮬레이터**. LAN IP(`192.168.x.x`)로는 Metro에 닿지 않습니다.

```powershell
adb reverse tcp:8081 tcp:8081
cd mobile
npm run start:dev
```

Dev Build URL: **`exp://127.0.0.1:8081`** 또는 **`exp://10.0.2.2:8081`**

> 발음 녹음·푸시는 **실기기**에서 테스트하세요.

Metro 로그:

```
[database] SQLite adapter (native dev build)
[api] base URL: http://192.168.0.12:5000
```

---

## 5. Dev Build 검증 체크리스트

| # | 항목 | Pass |
|---|------|------|
| 1 | 로그인 | ☐ |
| 2 | 녹음 → 분석 → AOMD 결과 | ☐ |
| 3 | **앱 완전 종료 후 재실행** → Profile 오프라인 기록 유지 | ☐ |
| 4 | 비행기 모드 분석 → Wi-Fi sync | ☐ |
| 5 | Send test push | ☐ |

---

## 문제 해결

### `failed to connect to 192.168.x.x:8081` (실기기)

**1. Metro가 PC에서 실행 중인지 확인**

```powershell
netstat -an | findstr 8081
# 0.0.0.0:8081 LISTENING 이어야 함
```

**2. 권장: Windows 전용 시작 스크립트**

```powershell
powershell -ExecutionPolicy Bypass -File scripts/start-dev-client.ps1 -ClearCache
```

출력된 `exp://192.168.x.x:8081` 을 Dev Build에 입력.

**3. 폰 브라우저로 Metro 도달 테스트 (Connect 전 필수)**

```
http://192.168.0.12:8081
```

- 페이지/JSON이 보이면 → Metro OK, Dev Build에서 `exp://192.168.0.12:8081`
- **타임아웃** → PC·폰 Wi-Fi 다름, 또는 공유기 **AP 격리** → 아래 Tunnel 사용

**4. Tunnel (Wi-Fi/AP 격리 우회)**

```powershell
powershell -ExecutionPolicy Bypass -File scripts/start-dev-client.ps1 -Tunnel
# 또는: npm run start:dev:tunnel
```

터미널에 표시되는 `exp://...` URL 사용.

| 증상 | 해결 |
|------|------|
| `eas: command not found` | `npx eas build ...` 사용 |
| API 연결 실패 | APK 빌드 시 `.env` IP 확인, `usesCleartextTraffic: true` |
| SQLite setup error | `npx expo-doctor`, `npm install` 재실행 |
| Metro 연결 실패 | 위 1–4 단계, `http://<IP>:8081` 브라우저 테스트 |
| 에뮬레이터 | `adb reverse tcp:8081 tcp:8081` → `exp://127.0.0.1:8081` |

---

## 다음: Internal Testing / Play Store

```powershell
npm run build:preview:android   # internal APK
# production → eas build --profile production --platform android
# eas submit --platform android
```

Generated: 2026-09-11 | Phase 11-6
