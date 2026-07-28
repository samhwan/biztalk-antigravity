# AGENTS.md — 업무 말투 변환기 (BizTalk Antigravity) 에이전트 개발 지침

이 문서는 Antigravity AI 코딩 에이전트가 **업무 말투 변환기** 프로젝트를 진행할 때 준수해야 하는 프로젝트 개요, 구조 및 개발 원칙을 정의합니다.

---

## 1. 프로젝트 개요 (Project Overview)

- **프로젝트명**: 업무 말투 변환기 (BizTalk Antigravity)
- **목표**: 전달하고자 하는 핵심 내용을 입력받아, 메시지 수신 대상(상사/임원, 타팀 동료, 고객/외부, 팀 내 동료)에 맞는 적절한 비즈니스 커뮤니케이션 말투로 변환하는 One Day 웹 서비스 개발.
- **핵심 기술 스택**:
  - **Backend**: Python 3.10+, FastAPI, Uvicorn, `python-dotenv`, `httpx` / `openai` SDK (Upstage Solar-Pro3 API 호환)
  - **Frontend**: HTML5, CSS3, Vanilla JavaScript (FastAPI Static Files 정적 마운트)
  - **AI Model**: Upstage Solar-Pro3 (`https://api.upstage.ai/v1/solar`)

---

## 2. 디렉토리 및 파일 구조 (Directory Structure)

```text
biztalk_antigravity/
├── backend/
│   ├── main.py                 # FastAPI 메인 앱
│   ├── routers/                # API 라우터 모듈 (convert.py)
│   ├── services/               # LLM 연동 로직 (tone_converter.py)
│   ├── prompts/                # 수신 대상별 프롬프트 템플릿 (templates.py)
│   ├── models/                 # Pydantic 데이터 모델 (schemas.py)
│   └── requirements.txt        # 백엔드 의존성 고정 버전 명세
├── frontend/
│   ├── index.html              # 메인 UI 웹페이지
│   ├── css/
│   │   └── style.css           # UI 스타일시트
│   └── js/
│       └── app.js              # 프론트엔드 API 연동 Script
├── .venv/                      # 가상환경
├── PRD_업무말투변환기.md        # 상세 제품 요구사항 정의서
├── 개요서_업무말투변환기.md       # 프로젝트 기획 배경 및 개요서
├── AGENTS.md                  # 본 에이전트 지침서
├── requirements.txt           # 루트 의존성 파일
├── .env                       # 환경 변수 (UPSTAGE_API_KEY 등 - Git 미추적)
└── .gitignore                  # Git 추적 제외 설정
```

---

## 3. Antigravity 개발 원칙 및 준수 사항 (Agent Rules)

### 🚨 핵심 3대 바이브 코딩 원칙
1. **완료 기준 정의 및 오버엔지니어링 금지**:
   - `PRD_업무말투변환기.md`의 완료 체크리스트 범위 내에서만 구현합니다.
   - 요청되지 않은 기능(회원가입, 로그인, DB 저장, 결제 등)은 절대 추가하지 않습니다.
2. **조사 먼저, 구현 나중**:
   - Upstage Solar-Pro3 API 호출 구조 및 패키지 사양을 미리 확인하고 코드를 작성합니다.
3. **원인 분석 선행 (Root Cause First)**:
   - 에러 발생 시 섣부른 코드 덮어쓰기/임시 조치를 금지합니다.
   - 실행 로그와 원인을 먼저 분석한 뒤 근본적인 해결책을 제시하고 수정을 진행합니다.

### 🛡️ 보안 및 환경 준수
- `.env` 파일의 내용(API Key 등)을 직접 출력하거나 외부에 노출하지 않습니다.
- `.env` 파일은 항상 `.gitignore`에 등록되어 있는지 검증합니다.

### 🔄 작업 프로세스 (Plan → Build → Verify)
- 다중 파일 수정이나 구조 변경 작업 시, 구현 전 수행 계획을 명시합니다.
- 코드를 작성/수정한 후에는 실행 테스트(`uvicorn main:app` 및 API 호출 검증)를 거쳐 작동 여부를 확인합니다.

---

## 4. 자주 사용되는 명령 및 검증 방법 (Commands)

- **FastAPI 서버 실행**:
  ```bash
  uvicorn main:app --reload
  ```
- **API 문서 및 Health Check 확인**:
  - Swagger UI: `http://127.0.0.1:8000/docs`
  - Health Check: `GET http://127.0.0.1:8000/health`
  - 말투 변환 API: `POST http://127.0.0.1:8000/api/convert`

---
## 5. 실행 및 테스트 (Running & Testing)

### 5.1. 환경 설정
```bash
# uv를 사용한 가상환경 생성 및 의존성 설치
uv venv .venv
source .venv/bin/activate  # Windows: .venv\Scripts\activate
pip install -r backend/requirements.txt
```

### 5.2. 백엔드 실행
```bash
cd backend
uvicorn main:app --reload --port 8000
```

### 5.3. 프론트엔드 확인
- `frontend/index.html`은 `http://localhost:8000` 으로 확인합니다. 
---

## 6. 보안 및 금지 사항 (Security & Restrictions)

- **API 키 보호**: `.env` 파일에 저장된 `UPSTAGE_API_KEY` 등이 코드에 노출되거나 커밋되지 않도록 주의합니다.
- **Git 조작**: `~/.gemini/GEMINI.md`에 명시된 Git 관련 금지 작업(강제 푸시, 히스토리 파괴 등)을 절대 수행하지 않습니다.
- **응답 언어**: 모든 설명과 주석은 **한국어**로 작성합니다.
---

### 7. @PRD_업무말투변환기.md 문서와 AGENTS.md 문서 항상 최신화 하기
* 모든 변경사항이 발생하면 (예를 들어 기능이나 요구사항이 변경 되거나, 화면명세가 변경되거나, Source Code가 변경 되거나 라이브러리 버전이 변경되면) 관련된 markdown 문서들도 반드시 업데이트 합니다. 
* 구현이 완료된 사항들은 `@PRD_업무말투변환기.md\2. 완료 체크리스트`에 모두 체크표시를 해서 완료 되었음을 반드시 표시하세요.
* `@PRD_업무말투변환기.md\8. 단계별 구현 순서` 에서도 단계별로 구현이 완료되면 체크표시를 해서 완료 되었음을 반드시 표시하세요.

---


* 단계별로 작성된 Plan 마크다운 문서의 링크와 함께 화면상에 요약해서 알려주세요.

---