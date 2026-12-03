# Phase 10 Part 1-D: Gemma 4 오디오 완전 연동

---

## 🚀 **Step 1: Cursor 실행**

```bash
cd /mnt/d/sangkny/work/doc/external_activity/Learning-Languages/pronunciation-master

code .
```

---

## 🎯 **Step 2: Cursor Ctrl+K → Part 1-D 완전 연동**

**Ctrl+K** 입력 → 아래 프롬프트 전체 복사 & 붙여넣기 → **Enter**

---

## 📋 **Cursor Ctrl+K 프롬프트 (Part 1-D 완전 연동)**

```
프로젝트: Pronunciation Master - Phase 10 Part 1-D: Gemma 4 오디오 완전 연동 (End-to-End)

현재 상태:
- Phase 10 Part 1-D 골격 구축 완료 (97d7c81)
- UI/API 구현 ✅
- 스펙트로그램 우회 ✅
- Whisper STT 폴백 ✅
- Part 2-4 완료 (251681d)
- Phase 11-15 로드맵 수립 (20984b5)

미완성 부분:
- ❌ Backend: LMStudio input_audio 미지원 → 오디오 바이트 전달 안 됨
- ❌ WebGPU: Conformer ONNX 미통합 → 스펙트로그램 우회 사용
- ❌ Mel-spectrogram: 표준 토큰 형식 연동 안 됨
- ❌ 테스트: End-to-end 테스트 미실행

작업 목표: Gemma 4 E4B의 네이티브 오디오 인코더를 실제로 사용하는 end-to-end 연동

구현 내용 (작업 1-8):

1. GEMMA4_NATIVE_AUDIO_IMPLEMENTATION.md 작성 (프로젝트 루트)
   
   내용:
   - 현재 상태 vs 완전 연동 상태 비교
   - Gemma 4 E4B 네이티브 오디오 스펙 (16kHz, 30초, Conformer)
   - 3가지 서버 옵션 비교:
     * Option 1: vLLM (오디오 입력 지원, 권장)
     * Option 2: HuggingFace Inference Server
     * Option 3: LMStudio 최신 버전 확인
   - Mel-spectrogram 표준 형식 (Google Gemma 4 사양)
   - WebGPU Conformer ONNX 모델 다운로드 링크
   - Transformers.js v4.1+ 멀티모달 파이프라인
   - 테스트 전략

2. backend/src/services/gemma4NativeAudioService.js 작성
   
   기능:
   - analyzeNativeAudio(audioBuffer, context)
     * 16kHz WAV를 input_audio 타입으로 전달
     * LMStudio → vLLM 전환 (input_audio 지원)
     * 응답: 음성 분석 결과 (텍스트 기반 아님)
   
   - convertToMelSpectrogram(audioBuffer)
     * WAV → mel-spectrogram (librosa 또는 jsfeat 사용)
     * Gemma 4 표준 형식 (80 mel bins, 50ms hop)
   
   - handleAudioWithIPA(audioBuffer, ipaChart, context)
     * 오디오 + IPA 이미지 동시 분석
     * Gemma 4 멀티모달 입력
   
   - fallbackToWhisper(audioBuffer)
     * input_audio 실패 시 Whisper STT 폴백
   
   에러 처리:
   - vLLM 연결 실패 → LMStudio 텍스트 기반으로 폴백
   - 오디오 형식 오류 → Whisper로 폴백

3. backend/src/routes/audio-analysis.js 수정
   
   엔드포인트:
   - POST /api/audio/analyze-native
     * 요청: {audioBase64, ipaChartUrl, word, userLevel}
     * 응답: {analysis, method: "Gemma4-Native" | "vLLM" | "Whisper"}
     * 헤더: X-Audio-Method (실제 사용된 서버)
   
   - GET /api/audio/info
     * 현재 오디오 서버 상태
     * {server: "vLLM" | "LMStudio", inputAudio: true/false}

4. docker-compose.yml 수정
   
   옵션 A: vLLM 사용 (권장)
   ```yaml
   vllm:
     image: vllm/vllm-openai:latest
     environment:
       MODEL_NAME: google/gemma-4-e4b-it
       GPU_MEMORY_FRACTION: 0.9
       ENABLE_AUDIO: "true"  # 오디오 입력 활성화
     ports:
       - "8000:8000"
     volumes:
       - vllm_cache:/root/.cache/huggingface/hub
   ```
   
   또는 옵션 B: LMStudio 최신 버전 (확인 필요)
   ```yaml
   lmstudio:
     image: lmstudio:latest
     environment:
       MODEL: google/gemma-4-e4b-it
       ENABLE_AUDIO: "true"
     ports:
       - "1234:1234"
   ```

5. backend/src/server.js 수정
   
   - gemma4NativeAudioService 임포트
   - /api/audio/analyze-native 라우터 등록
   - /api/audio/info 엔드포인트 추가
   - 서버 헬스체크에서 vLLM/LMStudio 상태 확인

6. frontend/src/components/PronunciationMissionWithGemma.jsx 수정
   
   분석 흐름 개선:
   ```
   음성 녹음
      ↓
   1️⃣ WebGPU Conformer (로컬, 프라이버시)
      ↓ 실패 시
   2️⃣ Backend Gemma 4 Native Audio (vLLM)
      ↓ 실패 시
   3️⃣ Whisper STT (폴백)
   ```
   
   UI 개선:
   - "오디오 서버 상태" 배지 (Native/vLLM/Whisper)
   - 실제 사용된 메서드 표시
   - 응답 시간 기록

7. frontend/src/services/audioService.js 수정
   
   - loadGemma4Conformer()
     * onnx-community/gemma-4-E4B-it-ONNX에서 Conformer 모듈 분리
     * Transformers.js v4.1+에서 audio 파이프라인 사용
   
   - analyzeWithNativeAudio(audioBlob, context)
     * WebGPU Conformer 직접 사용 (스펙트로그램 우회 제거)
     * 기기 내 처리 (프라이버시 ✅)
   
   - fallbackToBackend(audioBlob, context)
     * Backend /api/audio/analyze-native 호출
     * vLLM input_audio 전송

8. scripts/test-gemma4-native-audio.sh 작성
   
   테스트 항목:
   ```bash
   #!/bin/bash
   
   echo "=== Gemma 4 Native Audio 완전 연동 테스트 ==="
   
   # 1. 서버 상태 확인
   echo ""
   echo "1️⃣ 오디오 서버 상태 확인..."
   curl http://localhost:5000/api/audio/info
   # 예상 응답: {"server":"vLLM","inputAudio":true}
   
   # 2. 테스트 음성 생성 (10초 silence + 톤)
   echo ""
   echo "2️⃣ 테스트 음성 생성..."
   ffmpeg -f lavfi -i anullsrc=r=16000:cl=mono -t 10 -q:a 9 -acodec libmp3lame test_audio.wav
   
   # 3. Backend Native Audio 분석 (vLLM input_audio)
   echo ""
   echo "3️⃣ Backend Gemma 4 Native Audio 분석..."
   AUDIO_BASE64=$(base64 -w 0 test_audio.wav)
   curl -X POST http://localhost:5000/api/audio/analyze-native \
     -H "Content-Type: application/json" \
     -H "Authorization: Bearer $TOKEN" \
     -d "{\"audioBase64\":\"$AUDIO_BASE64\",\"word\":\"hello\",\"userLevel\":\"beginner\"}"
   
   # 예상 응답: 
   # {
   #   "analysis": "발음 분석 결과...",
   #   "method": "Gemma4-Native (vLLM)",
   #   "processingTime": 2500
   # }
   
   # 4. WebGPU Conformer 테스트 (브라우저에서)
   echo ""
   echo "4️⃣ WebGPU Conformer 테스트..."
   echo "  → 브라우저: http://localhost:5173"
   echo "  → 미션 → '녹음 시작' → Conformer 분석 (로컬)"
   echo "  → 예상: 2-3초 이내 응답 (프라이버시 ✅)"
   
   # 5. Fallback 테스트 (vLLM 중단 후)
   echo ""
   echo "5️⃣ Fallback 테스트..."
   echo "  → docker compose down vllm"
   echo "  → 다시 /analyze-native 호출"
   echo "  → 예상: Whisper STT로 폴백"
   
   # 6. 성능 비교
   echo ""
   echo "6️⃣ 성능 비교"
   echo "  - WebGPU Conformer: 2-3초 (로컬)"
   echo "  - Backend vLLM: 5-10초 (네트워크)"
   echo "  - Whisper: 3-5초 (폴백)"
   
   echo ""
   echo "=== 테스트 완료 ==="
   ```

완료 기준:
✓ GEMMA4_NATIVE_AUDIO_IMPLEMENTATION.md (현황 vs 목표 비교)
✓ gemma4NativeAudioService.js (input_audio 직접 전달)
✓ audio-analysis.js /analyze-native 엔드포인트
✓ docker-compose.yml vLLM 또는 최신 LMStudio 추가
✓ backend/src/server.js 서버 상태 헬스체크
✓ PronunciationMissionWithGemma.jsx (Conformer ONNX 직접 사용)
✓ audioService.js (WebGPU 스펙트로그램 우회 제거)
✓ scripts/test-gemma4-native-audio.sh (테스트 성공)
✓ vLLM 연결 성공 확인 (/api/audio/info)
✓ Backend Gemma 4 Native Audio 분석 테스트 (HTTP 200)
✓ WebGPU Conformer 로컬 추론 테스트 (2-3초)
✓ Fallback 테스트 (vLLM 중단 → Whisper)
✓ 성능 비교: 로컬(2-3초) vs 백엔드(5-10초)
✓ 음성 데이터 기기 내/네트워크 전송 경로 명확화
✓ git add . && git commit -m "Phase 10 Part 1-D: Gemma 4 오디오 완전 연동 (Native Audio + vLLM)"
✓ git push origin main
```

---

## ⚠️ **중요: 사전 준비**

### **vLLM vs LMStudio 선택**

**vLLM (권장, input_audio 지원 최신)**
```bash
# 설치
pip install vllm --break-system-packages

# 실행
python -m vllm.entrypoints.openai.api_server \
  --model google/gemma-4-e4b-it \
  --enable-audio-input  # 핵심: 오디오 입력 활성화
```

**LMStudio (확인 필요)**
- 최신 버전이 input_audio를 지원하는지 확인
- `LMStudio → Settings → Models → Audio Input` 확인

---

## 📊 **진행 예상 시간**

| 단계 | 시간 |
|------|------|
| 문서 + 코드 구현 | 40-50분 |
| vLLM 설치 + Docker | 15-20분 |
| 테스트 및 검증 | 20-30분 |
| Git commit | 5분 |
| **총합** | **80-105분** |

---

## 🎬 **지금 바로 시작**

```bash
code .

# Ctrl+K → 위 프롬프트 전체 복사 & 붙여넣기 → Enter
```

---

**Part 1-D 완전 연동으로 Pronunciation Master를 진정한 Gemma 4 오디오 앱으로 만들어봅시다!** 🚀
