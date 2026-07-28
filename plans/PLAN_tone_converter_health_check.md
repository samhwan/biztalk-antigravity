# PLAN tone_converter.py Health Check 검증 계획

## 🎯 목표
`backend/services/tone_converter.py` 내 Upstage Solar-Pro3 API 연동 로직이 정상 작동하고 말투 변환이 성공적으로 수행되는지 실측 검증

## 📋 세부 계획
1. **단위 테스트 스크립트 작성 (`scratch/test_tone_converter.py`)**
   - `.env` 파일의 `UPSTAGE_API_KEY` 로드 상태 확인
   - `tone_converter_service.convert_tone("내일까지 보고서 제출 어려울 것 같음", "boss")` 호출 테스트
2. **실행 테스트 및 결과 검증**
   - 가상환경 `.venv` 파이썬으로 테스트 스크립트 실행
   - Upstage API 응답 수신 및 변환 문장 출력 확인
3. **결과 보고 및 문서 반영**
   - 실행 결과(성공 여부 및 변환된 문장)를 사용자에게 보고

## ✅ 완료 기준
- Upstage Solar-Pro3 API를 통해 "boss" 대상 변환 문장이 오류 없이 정상 반환될 것
