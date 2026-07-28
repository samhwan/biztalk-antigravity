from fastapi import APIRouter, HTTPException, status
from backend.models.schemas import ConvertRequest, ConvertResponse
from backend.services.tone_converter import tone_converter_service

router = APIRouter()

@router.post("/convert", response_model=ConvertResponse, summary="말투 변환 API")
def convert_tone_endpoint(request: ConvertRequest):
    if not request.text or not request.text.strip():
        raise HTTPException(
            status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
            detail="text 필드는 필수입니다."
        )

    valid_audiences = {"boss", "colleague", "client", "team"}
    if request.target_audience not in valid_audiences:
        raise HTTPException(
            status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
            detail=f"유효하지 않은 수신 대상입니다. 허용값: {', '.join(valid_audiences)}"
        )

    try:
        converted_text = tone_converter_service.convert_tone(
            text=request.text,
            target_audience=request.target_audience
        )
        return ConvertResponse(
            converted_text=converted_text,
            target_audience=request.target_audience,
            original_text=request.text
        )
    except ValueError as ve:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=str(ve)
        )
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"LLM API 호출 중 오류가 발생했습니다: {str(e)}"
        )
