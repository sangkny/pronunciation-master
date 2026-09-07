# MOBILE_PWA.md — Progressive Web App

## 개요

모바일 브라우저에서 **홈 화면에 추가** 가능한 PWA로 Web 앱을 확장합니다.

| 항목 | 값 |
|------|-----|
| Manifest | `public/manifest.webmanifest` |
| Service Worker | `public/sw.js` |
| 등록 | `pwaService.js` → `main.jsx` |

## 오프라인 전략

- **App Shell**: `/`, `/index.html`, CSS/JS — Cache First
- **API**: Network First, 실패 시 캐시 폴백
- **Ontology**: `/api/ontology/domains` — 오프라인 캐시

## 스마트폰 설치 (LAN)

1. PC: `docker compose up -d --build`
2. PC: `powershell -File scripts/setup-smartphone-access.ps1` → LAN IP 확인
3. 스마트폰 Chrome/Safari → `http://<PC-LAN-IP>:5173`
4. 메뉴 → **홈 화면에 추가**
5. 앱 아이콘으로 실행

> Frontend는 `VITE_USE_RELATIVE_API=true`로 `/api` 프록시를 사용하므로 스마트폰에서 `localhost` 문제 없음.

상세: [docs/SMARTPHONE_ACCESS.md](./docs/SMARTPHONE_ACCESS.md)

---

Generated: 2026-09-07 | Phase 11 + PWA LAN Access
