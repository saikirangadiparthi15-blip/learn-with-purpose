
# ==========================================================
# LEARN WITH PURPOSE
# DUAL MODE BACKEND
# PART 1 OF 2
# ==========================================================

import os
import logging

from typing import Optional

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

from openai import (
    OpenAI,
    APIError,
    APIConnectionError,
    APIStatusError,
    AuthenticationError,
    RateLimitError,
)


# ==========================================================
# 1. CONFIGURATION
# ==========================================================

APP_NAME = "Learn With Purpose"
APP_VERSION = "2.0.0"

OPENAI_API_KEY = os.getenv("OPENAI_API_KEY")

OPENAI_MODEL = os.getenv(
    "OPENAI_MODEL",
    "gpt-4.1-mini"
)

logging.basicConfig(level=logging.INFO)

logger = logging.getLogger("learn_with_purpose")


# ==========================================================
# 2. FASTAPI APPLICATION
# ==========================================================

app = FastAPI(
    title=APP_NAME,
    description="AI-powered student learning platform",
    version=APP_VERSION
)


# ==========================================================
# 3. CORS
# ==========================================================

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "https://saikirangadiparthi15-blip.github.io",
        "http://localhost:3000",
        "http://127.0.0.1:5500"
    ],
    allow_credentials=False,
    allow_methods=["GET", "POST", "OPTIONS"],
    allow_headers=["*"]
)


# ==========================================================
# 4. OPENAI CLIENT
# ==========================================================

client: Optional[OpenAI] = None

if OPENAI_API_KEY:

    client = OpenAI(
        api_key=OPENAI_API_KEY,
        timeout=30.0,
        max_retries=0
    )

    logger.info("OpenAI key is configured.")

else:

    logger.warning(
        "OpenAI key is missing. Fallback mode enabled."
    )


# ==========================================================
# 5. REQUEST MODEL
# ==========================================================

class AskRequest(BaseModel):

    question: str = Field(
        ...,
        min_length=1,
        max_length=5000
    )

    subject: str = Field(
        default="General Learning",
        max_length=100
    )

    language: str = Field(
        default="en-IN",
        max_length=30
    )


# ==========================================================
# 6. LANGUAGE SUPPORT
# ==========================================================

LANGUAGES = {
    "en": "English",
    "en-in": "English",
    "english": "English",

    "te": "Telugu",
    "te-in": "Telugu",
    "telugu": "Telugu",

    "hi": "Hindi",
    "hi-in": "Hindi",
    "hindi": "Hindi"
}


def get_language(code: str) -> str:

    return LANGUAGES.get(
        code.strip().lower(),
        "English"
    )


# ==========================================================
# 7. OPENAI INSTRUCTIONS
# ==========================================================

def create_instructions(subject, language):

    return f"""
You are the educational assistant of Learn With Purpose.

Subject: {subject}

Response language: {language}

Teaching instructions:

1. Explain from beginner level.
2. Use simple language.
3. Explain difficult terminology.
4. Give step-by-step explanations.
5. Provide practical examples.
6. Include formulas when necessary.
7. Explain programming code line by line.
8. Show output for programming examples.
9. Explain mathematical calculations.
10. Use headings and bullet points.
11. Help students understand, not memorize.
12. Be accurate and do not invent facts.

Always respond in {language}.
"""

# ==========================================================
# LEARN WITH PURPOSE
# DUAL MODE BACKEND
# PART 2 OF 2
# ==========================================================


# ==========================================================
# 8. WITHOUT AI FALLBACK
# ==========================================================

def fallback_answer(question, subject, language):

    if language == "Telugu":

        return (
            "Learn With Purpose - సాధారణ అభ్యాస మోడ్\n\n"
            f"విషయం: {subject}\n"
            f"మీ ప్రశ్న: {question}\n\n"
            "ప్రస్తుతం OpenAI AI సేవ అందుబాటులో లేదు.\n"
            "ఇది AI రూపొందించిన సమాధానం కాదు.\n\n"
            "చదువుకోవడానికి సూచనలు:\n"
            "1. ప్రశ్నలోని ముఖ్యమైన పదాలను గుర్తించండి.\n"
            "2. ఆ అంశానికి సంబంధించిన ప్రాథమిక నిర్వచనాన్ని చదవండి.\n"
            "3. చిన్న ఉదాహరణలతో అభ్యాసం చేయండి.\n"
            "4. మీ సమాధానాన్ని పాఠ్యపుస్తకంతో పోల్చండి.\n\n"
            "OpenAI సేవ అందుబాటులోకి వచ్చినప్పుడు AI సమాధానాలు "
            "మళ్లీ పనిచేస్తాయి."
        )

    if language == "Hindi":

        return (
            "Learn With Purpose - सामान्य अध्ययन मोड\n\n"
            f"विषय: {subject}\n"
            f"आपका प्रश्न: {question}\n\n"
            "फिलहाल OpenAI AI सेवा उपलब्ध नहीं है।\n"
            "यह AI द्वारा बनाया गया उत्तर नहीं है।\n\n"
            "अध्ययन के सुझाव:\n"
            "1. प्रश्न के मुख्य शब्द पहचानें।\n"
            "2. विषय की मूल परिभाषा पढ़ें।\n"
            "3. छोटे उदाहरणों के साथ अभ्यास करें।\n"
            "4. उत्तर को अपनी पाठ्यपुस्तक से जाँचें।"
        )

    return (
        "LEARN WITH PURPOSE - BASIC LEARNING MODE\n\n"
        f"Subject: {subject}\n"
        f"Your question: {question}\n\n"
        "OpenAI AI service is currently unavailable.\n"
        "This is a built-in learning response, not an AI-generated answer.\n\n"
        "HOW TO STUDY THIS QUESTION:\n\n"
        "1. Identify the main concept in your question.\n"
        "2. Read the basic definition of that concept.\n"
        "3. Understand the important terms.\n"
        "4. Practise with simple examples.\n"
        "5. Write the answer in your own words.\n"
        "6. Check your answer using a trusted textbook.\n\n"
        "AI answers will become available again when "
        "OpenAI API access is working."
    )


# ==========================================================
# 9. HOME
# ==========================================================

@app.get("/")
async def home():

    return {
        "app": APP_NAME,
        "version": APP_VERSION,
        "status": "running",
        "modes": ["AI", "BASIC"],
        "message": "Welcome to Learn With Purpose"
    }


# ==========================================================
# 10. HEALTH
# ==========================================================

@app.get("/health")
async def health():

    return {
        "status": "healthy",
        "message": "Backend is working"
    }


# ==========================================================
# 11. AI STATUS
# ==========================================================

@app.get("/ai-status")
async def ai_status():

    return {
        "app": APP_NAME,
        "provider": "OpenAI",
        "model": OPENAI_MODEL,
        "api_key_configured": bool(OPENAI_API_KEY),
        "fallback_available": True,
        "current_mode": (
            "AI_AVAILABLE_TO_ATTEMPT"
            if client is not None
            else "BASIC_MODE"
        ),
        "note": (
            "A configured key does not guarantee valid credentials "
            "or available API credits."
        )
    }


# ==========================================================
# 12. ASK ENDPOINT
# ==========================================================

@app.post("/ask")
async def ask_ai(request: AskRequest):

    question = request.question.strip()

    subject = request.subject.strip() or "General Learning"

    language = get_language(request.language)

    if not question:

        raise HTTPException(
            status_code=400,
            detail="Please enter a question."
        )

    # Try OpenAI first.

    if client is not None:

        try:

            response = client.responses.create(
                model=OPENAI_MODEL,
                instructions=create_instructions(
                    subject,
                    language
                ),
                input=question
            )

            answer = response.output_text

            if answer and answer.strip():

                return {
                    "status": "success",
                    "mode": "AI",
                    "provider": "OpenAI",
                    "subject": subject,
                    "language": language,
                    "answer": answer.strip()
                }

            logger.warning("OpenAI returned an empty answer.")

        except (
            AuthenticationError,
            RateLimitError,
            APIConnectionError,
            APIStatusError,
            APIError
        ) as error:

            logger.warning(
                "OpenAI unavailable. Switching to basic mode: %s",
                type(error).__name__
            )

        except Exception:

            logger.exception("Unexpected OpenAI error.")

    # Fallback when OpenAI is unavailable.

    answer = fallback_answer(
        question,
        subject,
        language
    )

    return {
        "status": "success",
        "mode": "BASIC",
        "provider": "Built-in fallback",
        "subject": subject,
        "language": language,
        "answer": answer
    }


# ==========================================================
# 13. APPLICATION INFORMATION
# ==========================================================

@app.get("/info")
async def info():

    return {
        "name": APP_NAME,
        "version": APP_VERSION,
        "features": [
            "AI learning assistant",
            "Basic learning mode",
            "Multiple subjects",
            "English support",
            "Telugu support",
            "Hindi support",
            "Step-by-step learning"
        ]
    }


# ==========================================================
# 14. STARTUP
# ==========================================================

@app.on_event("startup")
async def startup():

    logger.info("%s started.", APP_NAME)

    logger.info(
        "OpenAI key configured: %s",
        bool(OPENAI_API_KEY)
    )

    logger.info("Fallback mode is enabled.")


# ==========================================================
# END OF MAIN.PY
# ==========================================================
