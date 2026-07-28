import os
from dotenv import load_dotenv
from langchain_openai import ChatOpenAI
from langchain_core.prompts import ChatPromptTemplate
from backend.prompts.templates import get_system_prompt

load_dotenv()

class ToneConverterService:
    def __init__(self):
        self.api_key = os.getenv("UPSTAGE_API_KEY")
        self.base_url = "https://api.upstage.ai/v1/solar"
        self.model_name = "solar-pro"

    def convert_tone(self, text: str, target_audience: str) -> str:
        if not self.api_key:
            raise ValueError("UPSTAGE_API_KEY가 설정되지 않았습니다. .env 파일을 확인해 주세요.")

        system_prompt = get_system_prompt(target_audience)

        prompt_template = ChatPromptTemplate.from_messages([
            ("system", system_prompt),
            ("user", "다음 문장을 지정된 어조로 변환해주세요:\n\n{input_text}")
        ])

        llm = ChatOpenAI(
            model=self.model_name,
            api_key=self.api_key,
            base_url=self.base_url,
            temperature=0.7
        )

        chain = prompt_template | llm
        result = chain.invoke({"input_text": text})

        return str(result.content).strip()

tone_converter_service = ToneConverterService()
