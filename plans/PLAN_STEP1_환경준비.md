# PLAN STEP 1. 환경 준비 구현 계획

## 🎯 목표
프로젝트 전반의 안정성을 확보하고, 가상환경 및 의존성을 정립하여 빠른 개발 기반 구축

## 📋 세부 계획
1. **GitHub 레포지토리 및 디렉토리 구조 생성**
   - `backend/` (`routers/`, `services/`, `prompts/`, `models/`)
   - `frontend/` (`css/`, `js/`)
2. **`.gitignore` 보강**
   - `.env`, `.venv/`, `__pycache__/` 등 추적 제외
3. **`requirements.txt` 명시적 버전 지정**
   - `fastapi`, `uvicorn`, `httpx`, `pydantic`, `openai`, `langchain-core`, `langchain-openai`
4. **가상환경 생성 및 의존성 패키지 설치**
   - `python -m venv .venv` 및 `pip install -r backend/requirements.txt`

## ✅ 완료 기준
- 가상환경 패키지 정상 설치 및 `.gitignore` 등록 확인
