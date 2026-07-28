# PLAN STEP 4. 배포 준비 계획

## 🎯 목표
Vercel Serverless 호스팅 환경에 맞는 배포 설정 구성 및 파이프라인 정립

## 📋 세부 계획
1. **Vercel 설정 파일 작성 (`vercel.json`)**
   - `@vercel/python` (FastAPI) & `@vercel/static` (Frontend) 동시 라우팅 설정
2. **동적 API_BASE 설정 (`frontend/js/app.js`)**
   - 호스트 환경에 따른 상대/절대 경로 자동 분기
3. **Git 상태 점검 및 배포 파이프라인 정리**
   - `.env` 기밀 유지 점검 및 Vercel 환경 변수 세팅 가이드 작성

## ✅ 완료 기준
- `vercel.json` 파일 생성 및 원스톱 배포 절차 확립
