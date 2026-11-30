# iOS Dev Build — Phase 11-6

> **목표:** iPhone **Development Build** → WatermelonDB **SQLite** + 마이크·푸시 실기기 검증  
> Android 가이드: [DEV_BUILD_ANDROID.md](./DEV_BUILD_ANDROID.md)

Expo Go는 LokiJS(메모리)만 사용합니다. Dev Build에서 SQLite가 활성화됩니다.

---

## 사전 조건

- [ ] iPhone (iOS 13+)
- [ ] [Apple Developer Program](https://developer.apple.com/programs/) (**유료**, 실기기 Dev Build·TestFlight)
- [ ] [Expo 계정](https://expo.dev/signup) + `npx eas login`
- [ ] EAS 프로젝트 연결 (`eas init` 완료, `app.config.js` `projectId`)
- [ ] PC: Docker backend `:5000` 실행 중
- [ ] `mobile/.env` 또는 EAS env — `EXPO_PUBLIC_API_URL=http://<PC-WiFi-IP>:5000`

```powershell
docker compose up -d --build
powershell -ExecutionPolicy Bypass -File scripts/setup-smartphone-access.ps1 -OpenFirewall
```

> Windows에서도 **iOS 바이너리는 EAS 클라우드**에서 빌드합니다 (로컬 Mac 불필요).

---

## 1. Apple / EAS 자격 증명

```powershell
cd mobile
npm install
npx eas login
npx eas credentials
```

- Apple Team 선택
- Development provisioning / distribution certificate (EAS **managed** 권장)
- `bundleIdentifier`: `com.pronunciationmaster.app`

---

## 2. LAN API URL (빌드 시 번들)

```powershell
Get-Content .env
# EXPO_PUBLIC_API_URL=http://192.168.0.12:5000
```

EAS 클라우드 빌드:

```powershell
npx eas env:create --name EXPO_PUBLIC_API_URL --value "http://192.168.0.12:5000" --environment development --visibility plaintext
```

Wi-Fi IP 변경 시 env 수정 후 **재빌드**.

---

## 3. Development 빌드 (실기기)

```powershell
cd mobile
npm run build:dev:ios
```

- 프로필: `development` (시뮬레이터 아님)
- 완료 후 EAS 대시보드에서 **.ipa** / 설치 링크

### 시뮬레이터만 (Mac Xcode Simulator용 .app)

```powershell
npm run build:dev:ios-simulator
```

프로필: `development-simulator`. **실기기 설치 불가.**

---

## 4. 설치 & Metro 연결

1. iPhone에 Dev Build 설치 (내부 배포 / QR)
2. PC·iPhone **같은 Wi-Fi**
3. Metro:

```powershell
cd mobile
npm run start:dev
```

또는:

```powershell
powershell -ExecutionPolicy Bypass -File scripts/start-dev-client.ps1
```

4. Dev Build → `exp://192.168.0.12:8081` (PC Wi-Fi IP로 교체)

> URL은 **`exp://`** — `http://` 아님.

### iOS 권한 팝업

| 권한 | 시점 |
|------|------|
| **마이크** | 첫 녹음 (`NSMicrophoneUsageDescription`) |
| **로컬 네트워크** | Metro/LAN API 접속 시 (iOS 14+) — **허용** 필수 |
| **알림** | 푸시 테스트 시 |

Metro 로그 예:

```
[database] SQLite adapter (native dev build)
[api] base URL: http://192.168.0.12:5000
```

---

## 5. iOS ATS (LAN HTTP)

개발용으로 `app.config.js`에 다음이 설정됨:

```js
NSAppTransportSecurity: { NSAllowsLocalNetworking: true }
```

- LAN `http://192.168.x.x:5000` API 접근 허용
- **App Store 제출 전:** HTTPS + 리버스 프록시로 전환하고 ATS 예외 축소 예정

---

## 6. Dev Build 검증 체크리스트

| # | 항목 | Pass |
|---|------|------|
| 1 | 로그인 | ☐ |
| 2 | 마이크 허용 → 녹음 → 분석 | ☐ |
| 3 | 앱 종료 후 재실행 → 오프라인 기록 유지 | ☐ |
| 4 | 비행기 모드 분석 → Wi-Fi sync | ☐ |
| 5 | Send test push | ☐ |
| 6 | 로컬 네트워크 팝업 허용 후 Metro 연결 | ☐ |

---

## 문제 해결

| 증상 | 해결 |
|------|------|
| API 연결 실패 | EAS `EXPO_PUBLIC_API_URL`, 로컬 네트워크 허용, 같은 Wi-Fi |
| Metro 8081 타임아웃 | `start-dev-client.ps1 -Tunnel`, `npm run start:dev:tunnel` |
| ATS / SSL 오류 (프로덕션 URL) | dev는 `NSAllowsLocalNetworking`; 배포는 HTTPS |
| `eas credentials` 실패 | Apple Developer 멤버십·Team ID 확인 |
| 시뮬레이터 마이크 없음 | **실기기**로 녹음 테스트 |

설정 확인:

```powershell
cd mobile
npx expo config --type public
```

`ios.infoPlist`에 `NSMicrophoneUsageDescription`, `NSAppTransportSecurity` 확인.

---

## 다음: TestFlight / App Store

```powershell
npx eas build --profile production --platform ios
npx eas submit --platform ios
```

Generated: 2026-11-30 | Phase 11-6 iOS