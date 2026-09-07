# 스마트폰에서 Pronunciation Master 접속 가이드

> PC와 스마트폰이 **같은 Wi-Fi**에 연결되어 있어야 합니다.

## 빠른 설정 (Windows)

```powershell
# 1. Docker 스택 실행
docker compose up -d --build

# 2. LAN IP 감지 + mobile/.env 생성 + 방화벽 (관리자 권한)
powershell -ExecutionPolicy Bypass -File scripts/setup-smartphone-access.ps1 -OpenFirewall
```

WSL / Git Bash:

```bash
docker compose up -d --build
bash scripts/setup-smartphone-access.sh
```

---

## 접속 방법

### A. Web PWA (브라우저 — 설치 없이)

1. PC에서 Docker 실행: `docker compose up -d --build`
2. 스마트폰 브라우저(Chrome/Safari)에서:

   ```
   http://<PC-LAN-IP>:5173
   ```

   예: `http://192.168.0.12:5173`

3. (선택) Chrome → **홈 화면에 추가** → PWA 앱처럼 실행

**동작 원리:** Frontend는 `VITE_USE_RELATIVE_API=true`로 `/api/*` 요청을 Vite 프록시가 backend:5000으로 전달합니다. 스마트폰에서 `localhost` 문제가 없습니다.

### B. Expo Native App (Expo Go)

1. 스마트폰에 [Expo Go](https://expo.dev/go) 설치
2. 설정 스크립트 실행 (위 참고) → `mobile/.env`에 `EXPO_PUBLIC_API_URL=http://<LAN-IP>:5000` 생성
3. Metro bundler 실행:

   ```bash
   cd mobile
   npm install
   npm run start:lan
   ```

4. QR 코드 스캔 → 앱 실행

**Wi-Fi가 다르거나 LAN이 막힌 경우:**

```bash
npm run start:tunnel
```

(API는 여전히 PC의 LAN IP:5000이 필요합니다.)

---

## 포트 (PORT-ALLOCATION.md SSOT)

| 포트 | 서비스 | 스마트폰 접근 |
|------|--------|--------------|
| **5173** | Frontend (Vite/PWA) | ✅ `http://<LAN-IP>:5173` |
| **5000** | Backend API | ✅ Expo / 직접 API |
| **8081** | Expo Metro | ✅ Expo Go (LAN 모드) |
| **19000–19002** | Expo Dev Tools | ✅ (Expo CLI) |
| 3030 | Grafana | PC 모니터링용 |
| 8010 | vLLM (optional) | PC/GPU 서버용 |

> Grafana(3030), vLLM(8010)은 MEDI-IOT/SVG-Stock과 충돌 방지를 위해 이미 재배정됨.

---

## Windows 방화벽

스마트폰에서 연결이 안 되면 **관리자 PowerShell**:

```powershell
powershell -ExecutionPolicy Bypass -File scripts/setup-smartphone-access.ps1 -OpenFirewall
```

열리는 포트: **5000**, **5173**, **8081**

---

## 확인

```bash
# PC에서
curl http://localhost:5000/api/health

# 스마트폰 브라우저에서
http://<LAN-IP>:5000/api/health
http://<LAN-IP>:5173
```

```bash
bash scripts/test-smartphone-access.sh
```

---

## 문제 해결

| 증상 | 해결 |
|------|------|
| Web은 되는데 Expo API 실패 | `mobile/.env`의 `EXPO_PUBLIC_API_URL`이 LAN IP인지 확인 |
| 둘 다 타임아웃 | Windows 방화벽, 같은 Wi-Fi 여부 확인 |
| `localhost`로 설정됨 | `bash scripts/setup-smartphone-access.sh` 재실행 |
| Docker frontend 502 | `docker compose restart frontend` |

---

Generated: 2026-09-07 | Phase 11 Mobile + PWA LAN Access
