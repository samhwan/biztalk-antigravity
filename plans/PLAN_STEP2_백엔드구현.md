# PLAN STEP 2. 백엔드 구현 계획

## 🎯 목표
FastAPI 기반 말투 변환 REST API 및 Upstage Solar-Pro3 LLM 연동 파이프라인 구축

## 📋 세부 계획
1. **Pydantic 스키마 설계 (`backend/models/schemas.py`)**
   - `ConvertRequest`, `ConvertResponse`, `HealthCheckResponse`
2. **수신 대상별 프롬프트 작성 (`backend/prompts/templates.py`)**
   - `boss`, `colleague`, `client`, `team` 맞춤형 시스템 프롬프트
3. **Upstage Solar-Pro3 연동 서비스 (`backend/services/tone_converter.py`)**
   - LangChain `ChatOpenAI` + `https://api.upstage.ai/v1/solar` 호환 연동
4. **API 라우터 구현 (`backend/routers/convert.py`)**
   - `POST /api/convert` 및 예외 처리
5. **메인 앱 설정 (`backend/main.py`)**
   - FastAPI 앱, CORS 미들웨어, `GET /health`, 정적 파일 마운트
6. **서버 실행 및 검증**
   - `uvicorn main:app --port 8000` 및 `/health` 호출 200 OK 수신

## ✅ 완료 기준
- `GET /health` 및 `POST /api/convert` 정상 작동 확인
