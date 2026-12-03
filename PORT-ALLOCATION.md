# 개발 PC 전체 Docker 포트 배정표

> **동기화**: 2026-09-11 — 마스터 `projects/PORT-ALLOCATION.md` + LookScan + **Windows Hyper-V 예약 포트** 반영  
> **SSOT**: 각 프로젝트 `docker-compose.yml` (실제 포트 기준)  
> **마스터 위치**: `e:/Office_Automation/idea-collection/projects/PORT-ALLOCATION.md`  
> **LookScan 참조**: `e:/Office_Automation/LOOKSCAN/PORT-ALLOCATION.md`

---

## ⚠️ Windows Hyper-V / Docker Desktop 예약 포트

Windows에서 `bind: access a socket in a way forbidden` 오류는 **다른 프로젝트와의 충돌이 아니라** OS 예약 범위일 수 있습니다.

```powershell
netsh interface ipv4 show excludedportrange protocol=tcp
```

**본 PC 예시 (2026-09-11):**

| 시작 | 끝 | 영향 |
|------|-----|------|
| 1043 | 1142 | ❌ 사용 불가 |
| 1143 | 1242 | ❌ 사용 불가 |
| 1243 | 1342 | ❌ 사용 불가 |
| 2877 | 2976 | ❌ 사용 불가 |
| **2977** | **3076** | ❌ **3030, 3000~3076 대부분 불가** |
| **3077** | **3176** | ❌ **3100(paperclip) 등 불가** |
| 5357 | 5357 | ❌ |
| 8029 | 8029 | ⚠️ vLLM 8010은 OK, 8029는 불가 |
| 8996 | 8996 | ❌ |
| 50000 | 50059 | ❌ |

**안전 구간 (본 PC):** `1343–2876`, `3177–5356`, `5360–8028`, `8030–8995`, `9000+`(프로젝트별 확인)

> pronunciation **Grafana**는 MEDI-IOT 3000 충돌 + Hyper-V **2977–3076** 때문에 **3200** 사용.

---

## ⚠️ 프로젝트 간 충돌 현황

| 포트 | 충돌 프로젝트 |
|------|-------------|
| **8501** | tacr-eval vs SVG-Stock |
| **3000** | MEDI-IOT vs (구) pronunciation Grafana |
| **8000** | SVG-Stock vs MEDI-IOT API vs (구) vLLM |

### ✅ pronunciation 포트 재배정 이력

| 서비스 | v1 | v2 | v3 (현재) | 이유 |
|--------|-----|-----|-----------|------|
| **Grafana** | 3000 | 3030 | **3200** | MEDI-IOT 3000 + Win Hyper-V 2977–3076 |
| **vLLM** | 8000 | — | **8010** | SVG-Stock / MEDI-IOT 8000 |

---

## 📱 스마트폰 LAN 접속 (pronunciation)

> **WSL + Docker Desktop:** `docker compose`는 WSL에서 실행, 포트는 **Windows 호스트**에 노출.  
> 스마트폰은 **Windows Wi-Fi IP**(`192.168.x.x`)로 접속 — WSL IP(`172.x.x.x`) ❌  
> 설정: `scripts/setup-smartphone-access.ps1` (Windows, 권장)

| 접근 방법 | URL | 포트 |
|----------|-----|------|
| **Web PWA** (브라우저) | `http://<LAN-IP>:5173` | 5173 |
| **Backend API** (Expo/직접) | `http://<LAN-IP>:5000` | 5000 |
| **Expo Metro** (Expo Go / Dev Build) | `npm run start:lan` | 8081 |
| Expo Dev Tools | Expo CLI | 19000–19002 |

**Windows 방화벽 인바운드 허용:** 5000, 5173, 8081

상세: `docs/SMARTPHONE_ACCESS.md`

---

## 외부 서비스 (Docker 외부)

| 서비스 | 호스트 포트 | 실행 위치 | 비고 |
|--------|-----------|----------|------|
| **LM Studio** | **1234** | Windows (`192.168.0.12`) | Serve on Local Network 필수 |
| **GPU 서버 SSH** | **22** | `192.168.0.23` | `medi-train:gpu` · CNN 훈련 |
| GPU 서버 (Docker) | — | `192.168.0.23` | 호스트 포트 외부 미노출 |

### LM Studio 설정 (필수)

| 항목 | 값 |
|------|-----|
| Port | **1234** |
| Serve on Local Network | **✅ 활성화** |

**접근 URL**

| 환경 | URL |
|------|-----|
| PowerShell | `http://localhost:1234/v1` |
| WSL / Docker (호스트) | `http://192.168.0.12:1234/v1` |
| Docker 컨테이너 | `http://host.docker.internal:1234/v1` |

---

## 프로젝트별 포트 현황

### MEDI-IOT
> 주력 안과 AI 플랫폼  
> 경로: `e:/Office_Automation/idea-collection/projects/`

| 호스트 | 컨테이너 | 비고 |
|--------|---------|------|
| 1883 | 1883 | MQTT |
| 3000 | 80 | ⚠️ Win Hyper-V 예약 가능 |
| 3001 | 3000 | |
| 3010 | 3000 | |
| 5452 | 5432 | postgres |
| 8001–8004 | 8000 | API |
| 8011 | 8010 | |
| 8080 | 8080 | |
| 8090 | 80 | |
| 9002 | 9001 | |
| 9010 | 9000 | |
| 9011 | 9001 | |
| 9091 | 9090 | prometheus |

### SVG-New-Bot
> 경로: `d:/sangkny/work/doc/external_activity/SVG-New-Bot/`

| 호스트 | 컨테이너 |
|--------|---------|
| 3002 | 3000 |
| 5679 | 5678 |
| 8100 | 8000 |
| 11434 | 11434 |

### SVG-Stock
> 단독 실행 원칙  
> 경로: `d:/sangkny/work/doc/external_activity/SVG-Stock-Recommend-MVP/`

| 호스트 | 컨테이너 | 비고 |
|--------|---------|------|
| 80 | 80 | |
| 443 | 443 | |
| 5433–5434 | 5432 | |
| 5678 | 5678 | |
| **8000** | 8000 | ⚠️ 점유 |
| **8501** | 8501 | ⚠️ tacr-eval 충돌 |
| 9000–9001 | 9000–9001 | |
| 26379 | 6379 | |

### pronunciation (Pronunciation Master)
> 경로: `d:/sangkny/work/doc/external_activity/Learning-Languages/pronunciation-master/`

| 호스트 | 컨테이너 | 서비스 | 비고 |
|--------|---------|--------|------|
| **5000** | 5000 | backend | 스마트폰 API |
| **5173** | 5173 | frontend | PWA |
| **5432** | 5432 | postgres | |
| **6379** | 6379 | redis | |
| **9090** | 9090 | prometheus | |
| **3200** | 3000 | grafana | `.env` `GRAFANA_PORT` |
| **8010** | 8000 | vllm | optional `--profile vllm` |
| **1234** | 1234 | lmstudio | optional `--profile lmstudio` |
| **8081** | — | Expo Metro | dev only |
| 19000–19002 | — | Expo Dev Tools | dev only |

```bash
# Grafana URL
http://localhost:3200   # admin / admin
```

### fin-stat
> 경로: `d:/sangkny/work/doc/external_activity/svg-fin-stat-analyzer/template/`

| 호스트 | 컨테이너 |
|--------|---------|
| 8300 | 8000 |

### proposal
> 경로: `e:/Office_Automation/svg-proposal-agent/`

| 호스트 | 컨테이너 |
|--------|---------|
| 5680 | 5678 |

### paperclip
> 경로: `e:/Office_Automation/paperclipai/paperclip/`

| 호스트 | 컨테이너 | 비고 |
|--------|---------|------|
| 3100 | 3100 | ⚠️ Win Hyper-V 3077–3176 |
| 5453 | 5432 | |

### medi-audit-engine
> 경로: `e:/Office_Automation/idea-collection/projects/medi-audit-engine/`

| 호스트 | 컨테이너 | 서비스 |
|--------|---------|--------|
| 5454 | 5432 | audit-postgres |
| 8500 | 8000 | audit-api |

### eyecare-platform
> 경로: `e:/Office_Automation/idea-collection/projects/eyecare-platform/`

| 호스트 | 컨테이너 | 서비스 |
|--------|---------|--------|
| 8211 | 8000 | eyecare-api |
| 8210 | 8000 | eyecare-ai-inference |
| 5455 | 5432 | eyecare-postgres |
| 6380 | 6379 | eyecare-redis |

### tacr-eval
> 경로: `d:/sangkny/work/doc/external_activity/TACR/SW/tacr-eval/`

| 호스트 | 컨테이너 | 비고 |
|--------|---------|------|
| **8501** | 8501 | ⚠️ SVG-Stock과 동시 실행 불가 |

### lookscan
> 경로: `e:/Office_Automation/LOOKSCAN/`

| 호스트 | 컨테이너 | 서비스 |
|--------|---------|--------|
| 8600 | 8000 | lookscan-api |
| 5456 | 5432 | lookscan-postgres |

> 예약(미구현): CV **8601**, Redis **6381**

---

## 동시 실행 가능 조합

| 조합 | 가능 | 비고 |
|------|------|------|
| MEDI-IOT + pronunciation | ✅ | Grafana **3200**, vLLM **8010** |
| MEDI-IOT + lookscan | ✅ | 8600/5456 |
| pronunciation + lookscan | ✅ | 5000/5173 vs 8600/5456 |
| eyecare-platform + lookscan | ✅ | 821x vs 8600 |
| pronunciation + SVG-Stock | ✅ | vLLM 8010 (SVG 8000 분리) |
| SVG-Stock + tacr-eval | ❌ | **8501** 공유 |
| SVG-Stock + 다른 프로젝트 | ⚠️ | 80/8000/9000 점유 |
| paperclip + pronunciation Grafana | ✅ | 3100 vs **3200** (단, 3100은 Win 예약 구간일 수 있음) |

---

## 관리 명령어

```powershell
# pronunciation — Docker 재기동
docker compose up -d --build

# Grafana 포트 변경 시 .env
# GRAFANA_PORT=3200

# Windows 예약 포트 확인
netsh interface ipv4 show excludedportrange protocol=tcp

# 스마트폰 LAN
powershell -File scripts/setup-smartphone-access.ps1 -OpenFirewall
bash scripts/test-smartphone-access.sh
bash scripts/test-phase11.sh
```
