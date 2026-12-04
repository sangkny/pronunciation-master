# Pronunciation Master - Cursor Handover Document

## 📋 프로젝트 개요

**프로젝트명:** Pronunciation Master  
**목적:** AI 기반 영어 발음 교정 및 상황별 동적 학습 앱  

**에이전트 거버넌스 (v5.0):** [AGENTS.md](./AGENTS.md) → [docs/agent/](./docs/agent/) (00·01·02 공통 + **10** 프로젝트 프로토콜). SUBSTITUTE: [docs/agent/SUBSTITUTES.yaml](./docs/agent/SUBSTITUTES.yaml).

---

## 🔄 현재 진행 현황 (최신 — **매 Handover 갱신**)

> **이 섹션(§1)에 항상 “지금 어디까지”를 기록합니다.**

| 항목 | 값 |
|------|-----|
| **현재 Phase** | **Phase 11 — 모바일 앱 (Expo)** |
| **진행 Part** | **11-6: Dev Build / 스토어 배포 준비** 🔶 |
| **직전 완료** | Part 11-5 — FCM 푸시; Android Expo Go 1차 검증 (`8b323b7`) |
| **Handover 커밋** | `f2f0224` — CI green (`47091537311`), Phase 11-6 evidence doc |
| **CI** | **success** run `47091537311` @ `f2f0224` (lockfiles, onnx CPU skip, Redis in CI) |
| **검증 (FIXTURE)** | `node scripts/test-analyze-native.mjs` — whisper-mock, ~38ms server latency |
| **Android E2E** | **NOT_RUN** (Dev Client on device) — see `docs/PHASE11_6_VALIDATION.md` |
| **다음 작업** | EAS Dev Build 실기기 E2E → Play/App 준비 — `docs/DEV_BUILD_ANDROID.md`, `docs/DEV_BUILD_IOS.md` |
| **Astryx** | Web PWA: optional deferred — `docs/ASTRYX_UI_ADOPTION.md` |
| **Portfolio** | `PORTFOLIO-ARCH-2026-12-03.2` @ `117d80d` — `docs/PORTFOLIO_RELATIONSHIPS.md` |
| **11-6 API bench** | FIXTURE — p50 RTT **71ms**, `whisper-mock`; vLLM **NOT_RUN** — `docs/evidence/phase11-6-benchmark-latest.json` |
| **Android E2E** | Dev Client on device — **NOT_RUN** (`docs/DEV_BUILD_ANDROID.md` §5) |
| **Architecture SSOT** | `docs/ARCHITECTURE.md` (Mermaid; independent product #12) |

### Phase 11 진행률

| Part | 내용 | 상태 |
|------|------|------|
| **11-1** | Expo + React Navigation + GemmaAudioScreen | **✅ 완료** |
| **11-2** | 녹음 UX (타이머, replay, WAV 16kHz) | **✅ 완료** |
| **11-3** | Zustand + Axios interceptors | **✅ 완료** |
| **11-4** | 오프라인 캐시 (WatermelonDB) | **✅ 완료** |
| **11-5** | FCM 푸시 (Expo Push) | **✅ 완료** |
| **11-6** | Dev Client + EAS + 스토어 준비 (Android/iOS) | **🔶 진행 중** |

### Phase 11-5 산출물 (완료)

- ✅ `expoPushService.js` — Expo Push API (FCM 경유)
- ✅ `/api/notifications/streak`, `/send-test`, `/send-streak-reminder`
- ✅ `usePushNotifications.js` — 토큰 등록 + 일일/스트릭 로컬 알림
- ✅ ProfileScreen — 푸시 상태 + streak + 테스트 버튼
- ✅ `PORT-ALLOCATION.md` — LookScan/medi-audit/eyecare 동기화

### Phase 11-4 산출물 (완료)

- ✅ `database/` — WatermelonDB schema + User/Analysis/Subscription models
- ✅ `syncService.js` — 업로드(unsynced) + 다운로드(list), LWW 충돌 해결
- ✅ `localDbService.js` — 로컬 저장/사용자 upsert
- ✅ `useOfflineData.js` — useAnalysisHistory, useOfflineAnalyses, useSyncStats
- ✅ `apiService.analyzeNativeWithOffline` — 오프라인 시 로컬 저장
- ✅ `App.js` — DatabaseProvider + NetInfo 복귀 시 자동 sync
- ✅ Backend `/api/analysis/sync`, `/api/analysis/list` + `mobile_analyses` 테이블
- ✅ GemmaAudioScreen — 동기화 대기 목록 표시
- ✅ ProfileScreen — unsynced count + Sync now

### Phase 11-3 산출물 (완료)

- ✅ `useAppStore.js` — user, token, tier, analysisHistory, isOnline
- ✅ `apiService.js` — Axios interceptors (401→logout, 429, 500, network)
- ✅ `authService.js` — login, register, logout, refreshToken
- ✅ `useApi.js` — request hook
- ✅ LoginScreen / GemmaAudioScreen / ProfileScreen Zustand 통합

### Phase 11-2 산출물 (완료)

- ✅ `RecordingUI.js` — 2-card UI (녹음 / 검수·분석)
- ✅ `GemmaAudioScreen.js` — 발음 분석 헤더 + AOMD 피드백
- ✅ `audioConfig.js` — SAMPLE_RATE, MAX_DURATION(ms), FORMAT, QUALITY
- ✅ expo-av 16kHz WAV + base64 → analyze-native

### Phase 11-1 산출물 (완료)

- ✅ `AppNavigator.js`, `ProfileScreen.js`, `mobile/README.md`

**실행:** `cd mobile && npm install && npx expo start`

---

**Phase 10: 프로덕션 SaaS 완성** ✅
```
├─ Part 1-D: ✅ 완전 연동 (Gemma 4 Native Audio E2E) — 4a4d7d1
├─ Part 2:   ✅ Rate Limiting + Redis — 49503db
├─ Part 3:   ✅ Kubernetes + Helm + minikube — 251681d
└─ Part 4:   ✅ Prometheus + Grafana — 251681d
```

**장기 전략:** `LONG_TERM_STRATEGY_ONTOLOGY_AOMD_SAAS.md`  
**Book:** `book/README.md` (Ch0–14)

---

## 프로젝트 완료 현황

### Phase 1: Web MVP (100% ✅)
- Frontend: React + Tailwind CSS, 5개 분야 UI
- Backend: Express + LMStudio Gemma 4
- Docker: backend + frontend 컨테이너
- TTS 기본 구현 (Web Speech API)
- 최종 커밋: `5d7569f`

### Phase 2: Ontology + AOMD + Scoring + Frontend (100% ✅)
- Ontology: 5개 도메인, 50개 개념, 250개 어휘
- AOMD: Advocate/Opposite/Meditator/Decisioner 4역할 피드백 엔진
- Scoring: 0-100 발음 정확도 채점 시스템
- Frontend: 분야 → 난이도 → 학습 경로 → 개념 상세 → 미션 흐름
- 최종 커밋: `2717f63`

### Phase 3: PostgreSQL + 인증 + 구독 + AOMD Frontend (100% ✅)
- Part 1: PostgreSQL (users, user_progress, user_scores, subscriptions, daily_usage)
- Part 2: JWT 인증 (회원가입/로그인, Bearer 토큰)
- Part 3: 구독 서비스 (Free/Pro/Enterprise, Stripe mock)
- Part 4: AOMD 피드백 UI (4역할 카드, 티어별 조건부 렌더링)
- 최종 커밋: `cacba9d`

---

### Phase 4: STT + Analytics + Leaderboard + i18n (100% ✅)
- 최종 커밋: `4aebfcc`

### Phase 5: PWA + i18n 확장 + Mobile + Stripe (100% ✅)
- Part 1: PWA — manifest, service worker, 홈 화면 설치
- Part 2: i18n — ja/zh + 지역 커리큘럼 API
- Part 3: mobile/ Expo 스캐폴드 (Login + Home)
- Part 4: Stripe webhook — POST /api/stripe/webhook
- 최종 커밋: `5fd6548`

### Phase 6: 모바일 녹음 + 푸시 + 프로덕션 배포 (100% ✅)
- Part 1: Expo 녹음 — `expo-av`, `MissionScreen`, scoring/AOMD API
- Part 2: 푸시 알림 — `expo-notifications`, `push_tokens` DB, `/api/notifications/*`
- Part 3: 프로덕션 — `docker-compose.prod.yml`, `frontend/Dockerfile`, `nginx.conf`
- Part 4: Stripe 프로덕션 — `isProduction()`, `STRIPE_PRODUCTION.md`, `DEPLOYMENT_GUIDE.md`
- 최종 커밋: `0b79675`

### Phase 7: STT + Stripe 검증 + CI/CD (100% ✅)
- Part 1: 모바일 STT — `sttEngine.js`, `/api/stt/*`, `mobile/sttService.js`
- Part 2: Stripe live — `GET /api/stripe/status`, `getProductionStatus()`
- Part 3: CI/CD — `.github/workflows/ci.yml`, `scripts/test-phase7.sh`
- Part 4: 문서 — `CI_CD_GUIDE.md`, `PHASE7_CODE_LOOP_PROMPTS.md`
- 최종 커밋: `fc62750`

### Phase 8: Enterprise SSO + 맞춤 Ontology + 모니터링 (100% ✅)
- Part 1: SSO — `ssoManager.js`, `/api/sso/*`, `sso_identities` DB
- Part 2: 맞춤 Ontology — `/api/custom-ontology/*` (Enterprise 전용)
- Part 3: 모니터링 — `monitoringService`, Sentry/Datadog 훅
- Part 4: 문서 — `SSO_GUIDE.md`, `MONITORING_GUIDE.md`
- 최종 커밋: `69380cd`

### Phase 9: 팀 + B2B API + CDN + Book (100% ✅)
- Part 1: 팀 관리 — `/api/teams/*`, `EnterprisePanel.jsx`
- Part 2: B2B API 키 — `/api/api-keys/*`, `X-API-Key` 인증
- Part 3: CDN — `nginx.conf` 캐시, `CDN_DEPLOYMENT_GUIDE.md`
- Part 4: Book — `book/` Ch0–12, Strategy/Handover 동기화
- 최종 커밋: `4a4e4ba`

---

## Phase 9 진행 현황

| Part | 내용 | 상태 |
|------|------|------|
| 1 | 팀/그룹 관리 | ✅ |
| 2 | B2B API 키 | ✅ |
| 3 | 글로벌 CDN | ✅ |
| 4 | Book Chapter + 문서 | ✅ |

## Phase 10 진행 현황

| Part | 내용 | 상태 | 커밋 |
|------|------|------|------|
| **1-D** | **Gemma 4 Native Audio E2E** | **✅ 완전 연동** | **4a4d7d1** |
| **2** | **Rate Limiting (Redis)** | **✅ 완료** | **49503db** |
| **3** | **Kubernetes (K8s + Helm)** | **✅ 완료** | **251681d** |
| **4** | **Monitoring (Prometheus + Grafana)** | **✅ 완료** | **251681d** |

> **Phase 10 전체 완료:** Part 1-D Native Audio E2E + Part 2–4 프로덕션 SaaS 인프라. 전체 아키텍처 완성.

## Phase 11 진행 현황

| Part | 내용 | 상태 | 비고 |
|------|------|------|------|
| **11-1** | **Expo + Navigation + Native Audio** | **✅ 완료** | `mobile/` |
| **11-2** | **녹음 UX + WAV 16kHz** | **✅ 완료** | `RecordingUI` |
| **11-3** | **Zustand + Axios interceptors** | **✅ 완료** | `useAppStore` |
| **11-4** | **오프라인 캐시 (WatermelonDB)** | **✅ 완료** | sync + local DB |
| **11-5** | **FCM 푸시 (Expo Push)** | **✅ 완료** | streak + test push |
| 11-6 | 스토어 배포 | 🔲 | |

> **프롬프트:** `PHASE11_CODE_LOOP_PROMPTS.md` | **시작:** `PHASE11_START_NOW.md` | **Book:** Ch14

## Phase 10 최종 현황

### Part 2: Rate Limiting (Redis) — `49503db`
- ✅ Free: 100 req/h | Pro: 1,000 req/h | Enterprise: 10,000 req/h
- ✅ IP 기반: 1,000 req/h
- ✅ Redis 분산 저장소 (`express-rate-limit`, `rate-limit-redis`)
- ✅ `scripts/test-rate-limit.sh`

### Part 3: Kubernetes 배포 — `251681d`
- ✅ Namespace, ConfigMap, Secret
- ✅ Deployment: Backend (3), Frontend (2)
- ✅ StatefulSet: PostgreSQL (10Gi), Redis (2Gi)
- ✅ Service + Ingress (`pronunciation-master.local`)
- ✅ HPA: Backend CPU 70% (2–5), Frontend CPU 80% (1–3)
- ✅ Helm Chart + `scripts/deploy-k8s.sh` + minikube 테스트

### Part 4: Prometheus + Grafana — `251681d`
- ✅ Backend `GET /metrics` (prom-client)
- ✅ 메트릭: HTTP RPS, 지연, 5xx, DB 연결, active requests
- ✅ Prometheus :9090 | Grafana :3000 (admin/admin)
- ✅ K8s + Docker Compose + `scripts/test-monitoring.sh`

### Part 1-D: Gemma 4 Native Audio — `4a4d7d1` ✅ (완전 연동)
- ✅ vLLM `input_audio` (base64 WAV) — `gemma4NativeAudioService.js`
- ✅ 128-bin mel-spec @ 16kHz — `convertToMelSpectrogram()`
- ✅ WebGPU Conformer ASR (스펙트로그램 PNG 우회 제거)
- ✅ API: `GET /api/audio/info`, `POST /api/audio/analyze-native`
- ✅ 4단계 폴백: WebGPU → vLLM Native → Whisper → Legacy LMStudio
- ✅ Docker vLLM profile + `scripts/test-gemma4-native-audio.sh`
- 📄 `GEMMA4_NATIVE_AUDIO_IMPLEMENTATION.md`

## 기술 스택 (Phase 10)

### Backend
- `express-rate-limit` + `rate-limit-redis` (Rate Limiting)
- `prom-client` (Prometheus 메트릭)

### 인프라 (Part 1-D 추가)
- vLLM (optional profile) — native `input_audio` | Redis 7-alpine
- Kubernetes (K8s + Helm) | Prometheus | Grafana

### 배포
- Docker Compose (로컬/프로덕션) — `--profile vllm` for native audio
- K8s Manifest (`k8s/`) | Helm Chart (`helm/`) | minikube (로컬 테스트)

### 다음 Phase
- **Phase 11:** 모바일 앱 — `PHASE11_ROADMAP.md`

---

### Part 1-D 상세 (Gemma 4 Native Audio — 완전 연동)

**전체 아키텍처**
```
[마이크] → MediaRecorder → audio/webm → WAV 16kHz mono
              │
              ├─► WebGPU (1st): Conformer ASR — Transformers.js (로컬, ~2-3s)
              │         └─ fail ↓
              ├─► Backend Native (2nd): vLLM input_audio — /api/audio/analyze-native
              │         └─ fail ↓
              ├─► Whisper STT (3rd): transcript → heuristic analysis
              │         └─ fail ↓
              └─► Legacy (4th): LMStudio text+image — /api/audio/analyze
```

**Gemma 4 공식 스펙 (Google AI for Developers)**
- ✅ 모델: 오디오 지원 (E2B/E4B/12B)
- ✅ 오디오 인코더: ~305M Conformer
- ✅ 지원 형식: 16kHz WAV, 최대 30초
- ✅ Mel-spec: 128-bin @ 16kHz

**구현 현황 (완전 연동)**

| 기능 | 구현 | 상태 |
|------|------|------|
| Backend vLLM `input_audio` | `gemma4NativeAudioService.js` | ✅ |
| Mel-spectrogram (128-bin) | `convertToMelSpectrogram()` | ✅ |
| WebGPU Conformer ASR | `loadGemma4Conformer()` — 스펙트로그램 우회 제거 | ✅ |
| Whisper STT 폴백 | `fallbackToWhisper()` | ✅ |
| 서버 상태 | `GET /api/audio/info` | ✅ |
| Legacy LMStudio | text+image (4th fallback) | ✅ |

**프로바이더 우선순위**
1. **WebGPU** — `Xenova/whisper-tiny.en` ASR (공식 Gemma 4 Conformer ONNX 대기)
2. **vLLM** — `input_audio` + optional IPA image (`docker compose --profile vllm`)
3. **Whisper** — `OPENAI_API_KEY` 설정 시
4. **LMStudio** — text+image legacy path

**관련 파일**
- `GEMMA4_NATIVE_AUDIO_IMPLEMENTATION.md` — E2E 아키텍처·테스트 전략
- `GEMMA4_AUDIO_IMPLEMENTATION.md` — 레거시 아키텍처·API 명세
- `backend/src/services/gemma4NativeAudioService.js` — vLLM native audio
- `backend/src/services/gemma4AudioService.js` — LMStudio legacy
- `backend/src/routes/audio-analysis.js` — `/info`, `/analyze-native`, `/analyze`
- `frontend/src/services/audioService.js` — WebGPU Conformer + backend native
- `frontend/src/components/PronunciationMissionWithGemma.jsx` — 상태 배지 UI
- `scripts/test-gemma4-native-audio.sh` — E2E 테스트

### Phase 10 완료 · Phase 11 예정

**Phase 10 — 100% 완료**
- [x] Part 1-D: Gemma 4 Native Audio E2E (`4a4d7d1`)
- [x] Part 2–4: Rate Limiting, K8s, Monitoring
- [x] 문서: `PHASE10_FINAL_SUMMARY.md`, `GEMMA4_NATIVE_AUDIO_IMPLEMENTATION.md`, Book Ch13

**Phase 11 — 진행 중 (Part 11-1)**
- [x] React Navigation + GemmaAudioScreen + ProfileScreen
- [ ] Part 11-2~11-6 — `PHASE11_ROADMAP.md`
- [ ] Book Ch14 완료 시 Ch12·Handover 동기화

**우선순위**
1. 🚀 Phase 11: 모바일 앱 (`PHASE11_CODE_LOOP_PROMPTS.md`)
2. 🔲 Phase 12: 고급 분석
3. 🔲 Phase 14: Advanced STT/TTS

### 기술 스택 (Part 1-D)

**구현됨**
- Frontend: Transformers.js Conformer ASR + WebGPU + WAV 16kHz 변환
- Backend: vLLM `input_audio` + mel-spec + Whisper fallback
- Legacy: LMStudio Gemma 4 E4B (text + image)
- 폴백: 4단계 (WebGPU → vLLM Native → Whisper → Legacy)

**향후 개선 (선택)**
- 공식 `google/gemma-4-E4B-it-ONNX` Conformer 파이프라인 (Transformers.js v4.1+)
- LMStudio `input_audio` 지원 시 vLLM 대체 가능

---

## Phase 4 진행 현황 (STT + Analytics + Leaderboard + i18n)

### Part 1: STT ✅
- `STT_SYSTEM.md`, `frontend/src/services/sttService.js`
- PronunciationMission — Web Speech API 병렬 인식

### Part 2: Analytics ✅
- `ANALYTICS_SYSTEM.md`, `analyticsEngine.js`, `/api/analytics/*`
- `ProgressDashboard.jsx` — DB 기반 통계

### Part 3: Leaderboard ✅
- `GET /api/analytics/leaderboard`
- `Leaderboard.jsx`

### Part 4: i18n ✅
- `frontend/src/i18n/translations.js` (ko/en)
- `useLanguage.js` — 헤더 언어 토글

### Phase 4 남은 작업
- Stripe 실결제 webhook
- React Native 모바일 앱
- 전체 UI i18n 확장

---

## Phase 4 계획 (향후 확장)
- Stripe 실제 결제 통합 (현재 테스트/mock 키)
- 음성 인식(STT) 개선 — 더 정확한 IPA 인식
- 모바일 앱 (React Native)
- 국제화 (다국어 지원)
- 고급 분석 (사용자 진도 리포트, Leaderboard)

---

## 마지막 업데이트
- **날짜:** 2026-07-29
- **상태:** Phase 11 Part 11-5 **✅ 완료** | Part 11-6 다음
- **현재 작업:** App Store / Play Store 배포 (EAS)
- **Handover 커밋:** `ed89ca5` (Phase 11 Part 11-1)
- **브랜치:** `main`
- **Mobile:** `cd mobile && npx expo start`
- **테스트:** `scripts/test-phase11.sh`

---

## 최종 상태 (2026-07-12)

- **Phase 3:** PostgreSQL + 인증 + 구독 + AOMD Frontend (100% ✅)
- **최종 커밋:** `cacba9d`
- **이전 커밋:** `2717f63` (Phase 2), `5d7569f` (Phase 1 Ontology)
- **브랜치:** `main`
- **Docker:** postgres:5432, backend:5000, frontend:5173
- **API 테스트**
  - PostgreSQL 5개 테이블 자동 생성 ✅
  - `POST /api/auth/register` / `login` ✅
  - JWT 인증 미들웨어 (`/api/*`) ✅
  - `GET /api/subscription/tier` / `status` ✅
  - AOMD 티어별 필터링 (Free: Advocate만) ✅
- **Frontend**
  - 로그인/회원가입 폼 ✅
  - 구독 모달 (Free/Pro/Enterprise) ✅
  - AOMDFeedbackPanel 4역할 카드 ✅
  - PronunciationMission AOMD API 연동 ✅

---

## ✅ 완료된 작업

### 인프라 & 환경
- ✅ Docker Compose: postgres + backend + frontend (3서비스)
- ✅ PostgreSQL 16 (pronunciation_master DB)
- ✅ 포트: Backend 5000, Frontend 5173, PostgreSQL 5432
- ✅ LMStudio Gemma 4 (호스트:1234, Docker 외부)

### 백엔드 (Phase 1–3)
- ✅ Express.js 서버 + JWT 인증 미들웨어
- ✅ LLM Manager (LMStudio) + 샘플 폴백
- ✅ Ontology Engine — 5도메인, 50개념, 250어휘
- ✅ AOMD Engine — 4역할 피드백, 티어별 필터링
- ✅ Scoring Engine — 0-100 채점
- ✅ DB Manager — PostgreSQL 5테이블 CRUD
- ✅ Auth Manager — bcrypt + JWT (24h)
- ✅ Subscription Manager — Free/Pro/Enterprise
- ✅ Stripe Manager — mock 결제 (테스트 키)

### 프론트엔드 (Phase 1–3)
- ✅ React + Tailwind CSS, 반응형 디자인
- ✅ 로그인/회원가입 + localStorage 토큰 복구
- ✅ Ontology 학습 흐름 (분야→난이도→경로→개념→미션)
- ✅ PronunciationMission — 녹음→점수→AOMD API
- ✅ AOMDFeedbackPanel — 4역할 카드 (Free: Advocate만)
- ✅ SubscriptionModal — 3티어 업그레이드 UI
- ✅ TTS (Web Speech API)

### DevOps & 문서
- ✅ Git 저장소 (main, auto-push hook)
- ✅ ONTOLOGY_DESIGN.md, AOMD_FRAMEWORK.md, SCORING_SYSTEM.md
- ✅ DATABASE_SCHEMA.md, AUTHENTICATION_FLOW.md, SUBSCRIPTION_TIERS.md
- ✅ AOMD_FEEDBACK_UI.md, LONG_TERM_STRATEGY_ONTOLOGY_AOMD_SAAS.md

---

## 🏗️ 현재 프로젝트 구조

```
pronunciation-master/
├── CURSOR_HANDOVER.md               # 협업 가이드 (본 문서)
├── LONG_TERM_STRATEGY_ONTOLOGY_AOMD_SAAS.md  # 장기 전략
├── DATABASE_SCHEMA.md               # PostgreSQL 5테이블
├── AUTHENTICATION_FLOW.md           # JWT 인증 플로우
├── SUBSCRIPTION_TIERS.md            # Free/Pro/Enterprise
├── AOMD_FEEDBACK_UI.md              # AOMD Frontend UI 설계
├── ONTOLOGY_DESIGN.md / AOMD_FRAMEWORK.md / SCORING_SYSTEM.md
├── backend/
│   ├── data/ontology.json
│   ├── src/
│   │   ├── server.js
│   │   ├── services/  (llm, ontology, aomd, scoring, db, auth, subscription, stripe)
│   │   ├── middleware/ (authMiddleware, tierMiddleware)
│   │   └── routes/    (ontology, aomd, scoring, auth, subscription, mission)
│   └── Dockerfile
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── components/ (AOMDFeedbackPanel, PronunciationMission, SubscriptionModal)
│   │   └── services/  (apiClient, authService, aomdService)
│   └── Dockerfile.dev
└── docker-compose.yml               # postgres + backend + frontend
```

---

## 🎯 SaaS & Ontology 현황 (장기 전략 정렬)

| 티어 | 가격 | 일일 연습 | AOMD | 점수 보관 | 상태 |
|------|------|-----------|------|-----------|------|
| Free | $0 | 5회 | Advocate만 | 7일 | ✅ 구현 |
| Pro | $9.99/월 | 무제한 | 4역할 전체 | 무제한 | ✅ 구현 (mock 결제) |
| Enterprise | $299/월 | 무제한 | 4역할 + API | 무제한 | ✅ 구현 (mock 결제) |

**Ontology:** v1.0 — 5도메인, 50개념, 250어휘, 학습 경로 API  
**AOMD:** 4역할 LLM+템플릿, 티어별 Frontend 렌더링  
**진도 추적:** PostgreSQL user_progress, user_scores 영구 저장

---

## 🔄 개발 워크플로우

### 매일 아침
```bash
cd Learning-Languages/pronunciation-master

# 최신 코드 가져오기
git pull origin main

# Docker 실행
docker compose up

# 앱 확인
http://localhost:5173
```

### 개발 중
```
Cursor에서:
1. Ctrl+K 누르기
2. 아래 프롬프트 사용
3. 코드 생성/수정
4. 테스트
5. Git 커밋
```

### 저녁
```bash
git add .
git commit -m "feat/fix: ..."
git push origin main
```

---

## 💬 Cursor와 협업할 때 사용할 프롬프트들

### 프롬프트 1: UI 개선
```
프로젝트: Pronunciation Master
파일: frontend/src/App.jsx
현재 상태: 분야 선택 UI만 있음

요청:
1. Tailwind CSS로 전체 UI 스타일링
2. 분야별로 다른 배경색 지정
3. 호버 시 색상 변경 효과
4. 선택된 분야를 강조 표시
5. "상황 입력" 화면으로 전환 기능 추가

참고:
- 분야: medical, telecom, finance, tech, automotive
- 각 분야에 emoji 있음
- 반응형 디자인 필요
```

### 프롬프트 2: API 연결
```
파일: frontend/src/App.jsx

요청:
1. "상황 입력" 화면 만들기
   - 입력 필드: 사용자 상황 입력
   - 버튼: "맞춤 연습 생성"

2. Backend API 호출
   - POST /api/mission/generate-by-scenario
   - 요청: {scenario, category, count}
   - 응답: missions 배열

3. 결과 표시
   - API 응답받은 미션들 화면에 표시
   - 로딩 상태 표시
   - 에러 처리

참고: apiClient.js 사용해서 API 호출
```

### 프롬프트 3: LLM 연결
```
파일: backend/src/services/llmManager.js

요청:
1. generateScenarioBasedMissions() 구현
   - Ollama에 실제로 연결
   - mistral 모델 사용
   - 프롬프트: "다음 상황에서 발음 연습할 5개 문장 생성: [시나리오]"

2. 응답 파싱
   - LLM 응답을 JSON으로 변환
   - 각 미션에 id, sentence, focusPoints 포함

3. 에러 처리
   - Ollama 연결 실패 시 샘플 데이터 반환
   - 타임아웃 처리 (30초)

테스트 후:
curl http://localhost:11434/api/tags (Ollama 확인)
```

### 프롬프트 4: TTS 구현
```
파일: frontend/src/App.jsx

요청:
1. Web Speech API를 사용한 TTS
   - 함수: speakText(text, rate = 0.8)
   - 각 미션 문장 옆에 "🔊 재생" 버튼
   - 클릭 시 발음 예시 음성 재생

2. 음성 속도 조절
   - 정상 속도 (1.0)
   - 느린 속도 (0.8)
   - 매우 느린 속도 (0.6)

3. 재생 중 상태 표시
   - 버튼이 "■ 정지"로 변경
   - 재생 완료 시 다시 "🔊 재생"로 변경
```

### 프롬프트 5: STT 구현 (나중)
```
파일: frontend/src/App.jsx

요청:
1. Web Speech API를 사용한 STT
   - 함수: recordAudio()
   - 각 미션에 "🎤 녹음" 버튼
   - 클릭 시 음성 녹음 시작

2. 녹음 상태 표시
   - 녹음 중: "■ 중지" 버튼
   - 녹음 완료: "✓ 저장"

3. 발음 분석
   - Backend API /api/pronunciation/analyze 호출
   - 정확도 점수 표시
   - 피드백 메시지 표시

현재는 미니어처 데이터로 테스트
```

---

## 🔗 API 명세

### Auth API (JWT 필요: `/api/auth/*` 제외)

#### POST /api/auth/register
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com","name":"John","password":"password123"}'
```

#### POST /api/auth/login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com","password":"password123"}'
# 응답: { "success": true, "token": "...", "user": {...} }
```

> **참고:** `/api/*` 엔드포인트는 `Authorization: Bearer <token>` 헤더 필요

### Subscription API

#### GET /api/subscription/tier
#### GET /api/subscription/status
#### POST /api/subscription/upgrade — `{ "tier": "Pro" }`

### GET /api/health
```bash
curl http://localhost:5000/health
# 응답: {"status":"healthy"}
```

### POST /api/mission/generate-by-scenario
```bash
curl -X POST http://localhost:5000/api/mission/generate-by-scenario \
  -H "Content-Type: application/json" \
  -d '{
    "scenario": "의료기기 전시회 발표",
    "category": "medical",
    "count": 5
  }'

# 응답:
{
  "missions": [
    {
      "id": 1,
      "sentence": "This advanced imaging system provides real-time diagnostic capabilities.",
      "focusPoints": ["imaging", "diagnostic", "capabilities"],
      "difficulty": "medium"
    },
    ...
  ]
}
```

### POST /api/pronunciation/analyze
```bash
curl -X POST http://localhost:5000/api/pronunciation/analyze \
  -H "Content-Type: application/json" \
  -d '{
    "sentence": "This is a test sentence",
    "userTranscript": "This is a test sentence",
    "focusPoints": ["test", "sentence"]
  }'
```

### Ontology API

#### GET /api/ontology/domains
```bash
curl http://localhost:5000/api/ontology/domains
# 응답: { "success": true, "domains": [{ "id": "medical", "name": "Medical Devices", "conceptCount": 10 }, ...] }
```

#### GET /api/ontology/domain/:domainId/concepts
```bash
curl http://localhost:5000/api/ontology/domain/medical/concepts
# 응답: { "success": true, "domainId": "medical", "concepts": [...] }
```

#### GET /api/ontology/concept/:conceptId
```bash
curl http://localhost:5000/api/ontology/concept/med_003
# 응답: { "success": true, "concept": {...}, "prerequisites": [...] }
```

#### GET /api/ontology/learning-path/:domainId
```bash
curl "http://localhost:5000/api/ontology/learning-path/medical?userLevel=beginner"
# 응답: { "success": true, "domainId": "medical", "path": [...] }
```

#### GET /api/ontology/vocabulary/:conceptId
```bash
curl http://localhost:5000/api/ontology/vocabulary/med_001
# 응답: { "success": true, "conceptId": "med_001", "vocabulary": [...] }
```

### AOMD API

#### POST /api/aomd/feedback
```bash
curl -X POST http://localhost:5000/api/aomd/feedback \
  -H "Content-Type: application/json" \
  -d '{"userPronunciation":"ih-MAJ-ing","correctPronunciation":"IM-ij-ing","word":"imaging","score":75,"context":"Medical"}'

# 응답: { "success": true, "advocate": "...", "opposite": "...", "meditator": "...", "decisioner": "..." }
```

#### POST /api/scoring/calculate
```bash
curl -X POST http://localhost:5000/api/scoring/calculate \
  -H "Content-Type: application/json" \
  -d '{"userPronunciation":"ih-MAJ-ing","correctPronunciation":"IM-ij-ing","userLevel":"intermediate","difficulty":"intermediate"}'

# 응답: { "success": true, "totalScore": 48, "breakdown": {...}, "grade": "developing" }
```

---

## 📦 주요 의존성

### Backend
- express: 4.18.2
- cors: 2.8.5
- dotenv: 16.3.1

### Frontend
- react: 18.2.0
- react-dom: 18.2.0
- vite: 5.0.8
- lucide-react: 0.263.1 (아이콘)

---

## 🐛 알려진 문제 & 해결방안

### 1️⃣ docker-compose.yml version 경고
```
경고: the attribute `version` is obsolete
해결: docker-compose.yml 첫 줄의 version 라인 제거 (이미 처리됨)
```

### 2️⃣ Frontend 빌드 경고
```
경고: Could not auto-determine entry point from rollupOptions or html files
이유: vite.config.js에서 entry point 명시 안 함
현재: 무시해도 됨 (앱 정상 작동)
```

### 3️⃣ Ollama 모델 없음
```
현재: 샘플 데이터 반환 중
향후: ollama pull mistral로 모델 다운로드
```

---

## 📚 문서 및 참고자료

### 생성된 문서들
- `.cursorrules` - Cursor 규칙
- `CURSOR_MASTER_PROMPTS.md` - 10가지 프롬프트
- `CURSOR_SETUP_GUIDE.md` - Cursor 설정 가이드
- `CLAUDE_CODE_GUIDE.md` - Claude Code 가이드
- `CURSOR_VS_CLAUDE_CODE.md` - 비교 가이드

### 외부 참고
- [Vite 공식 문서](https://vitejs.dev)
- [React 공식 문서](https://react.dev)
- [Express.js 가이드](https://expressjs.com)
- [Ollama 문서](https://ollama.ai)

---

## 🎯 Phase별 완료 요약

| Phase | 모듈 | 커밋 | 상태 |
|-------|------|------|------|
| Phase 1 | Web MVP (React, Express, Docker, TTS) | `5d7569f` | ✅ 100% |
| Phase 2 | Ontology + AOMD + Scoring + Frontend | `2717f63` | ✅ 100% |
| Phase 3 | PostgreSQL + Auth + Subscription + AOMD UI | `cacba9d` | ✅ 100% |

---

## ✨ 최종 체크리스트

```
Phase 1–3 완료 확인:
☑ Ontology/AOMD/Scoring API 테스트 통과
☑ PostgreSQL 5테이블 생성 및 데이터 저장
☑ JWT 회원가입/로그인/인증 미들웨어
☑ 구독 티어 (Free/Pro/Enterprise) + mock 업그레이드
☑ AOMDFeedbackPanel 4역할 UI (티어별 조건부)
☑ Frontend 로그인 → 학습 경로 → 미션 → AOMD 피드백
☑ Docker compose (postgres + backend + frontend) 정상
☑ Git 커밋 cacba9d 푸시 완료
☑ CURSOR_HANDOVER.md 최종 업데이트

Phase 4 시작 전:
☐ Stripe 실결제 키 설정
☐ STT 정확도 개선
☐ 이 문서 + LONG_TERM_STRATEGY 참고
```

---

**Cursor와 함께 효율적으로 개발하세요! 🚀**

이 문서는 지속적으로 업데이트됩니다.
마지막 업데이트: 2026-07-29 (Phase 11 Part 11-1 시작 — Expo + Native Audio Mobile)
