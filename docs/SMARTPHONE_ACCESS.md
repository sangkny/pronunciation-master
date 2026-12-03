# 스마트폰에서 Pronunciation Master 접속 가이드

> PC와 스마트폰이 **같은 Wi-Fi**에 연결되어 있어야 합니다.

## WSL + Docker Desktop 아키텍처

```
[스마트폰] ──Wi-Fi──► [Windows 호스트 :5173 / :5000 / :8081]
                              ▲
                              │ Docker Desktop 포트 포워딩
                              │
                    [Docker VM — backend / frontend 컨테이너]
                              │
                    host.docker.internal:1234 → Windows LM Studio
```

| 구성요소 | 실행 위치 | 스마트폰이 접속하는 주소 |
|---------|----------|------------------------|
| backend / frontend | Docker (WSL에서 `docker compose`) | `http://<Windows-WiFi-IP>:5000` / `:5173` |
| LM Studio | Windows 호스트 | 컨테이너 → `host.docker.internal:1234` |
| Expo Metro | WSL 또는 Windows | `http://<Windows-WiFi-IP>:8081` |

> **중요:** WSL 내부 IP(`172.x.x.x`)는 스마트폰에서 **접근 불가**합니다.  
> 반드시 Windows Wi-Fi IP(`192.168.x.x`)를 사용하세요.

## 빠른 설정 (WSL + Docker — 권장)

```bash
# WSL 터미널
cd /mnt/d/.../pronunciation-master
docker compose up -d --build
```

```powershell
# Windows PowerShell (관리자) — Wi-Fi IP + 방화벽
powershell -ExecutionPolicy Bypass -File scripts/setup-smartphone-access.ps1 -OpenFirewall
```

WSL에서 LAN IP만 확인할 때 (PowerShell 경유):

```bash
bash scripts/setup-smartphone-access.sh
# 172.x 가 나오면 실패 — Windows 스크립트 사용 또는 수동 IP:
bash scripts/setup-smartphone-access.sh 192.168.0.12
```

## 빠른 설정 (Windows PowerShell만)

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
| 3200 | Grafana | PC 모니터링용 |
| 8010 | vLLM (optional) | PC/GPU 서버용 |

> Grafana(3200), vLLM(8010)은 MEDI-IOT/SVG-Stock·Windows Hyper-V 예약 포트와 충돌 방지를 위해 재배정됨.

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
| `localhost`로 설정됨 | `setup-smartphone-access.ps1` 재실행 (Windows Wi-Fi IP) |
| WSL IP `172.x` 가 출력됨 | Windows Wi-Fi IP 수동 지정: `bash scripts/setup-smartphone-access.sh 192.168.x.x` |
| Docker frontend 502 | `docker compose restart frontend` |

---

Generated: 2026-09-07 | Phase 11 Mobile + PWA LAN Access
