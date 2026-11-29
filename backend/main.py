
# ==========================================================
# LEARN WITH PURPOSE
# FastAPI Backend - Part 1 of 2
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
# 1. LOGGING
# ==========================================================

logging.basicConfig(level=logging.INFO)

logger = logging.getLogger("learn_with_purpose")


# ==========================================================
# 2. APPLICATION CONFIGURATION
# ==========================================================

APP_NAME = "Learn With Purpose"

APP_VERSION = "1.0.0"

OPENAI_API_KEY = os.getenv("OPENAI_API_KEY")

OPENAI_MODEL = os.getenv(
    "OPENAI_MODEL",
    "gpt-4.1-mini"
)


# ==========================================================
# 3. CORS CONFIGURATION
# ==========================================================

DEFAULT_ORIGINS = [
    "https://saikirangadiparthi15-blip.github.io",
    "http://localhost:3000",
    "http://127.0.0.1:5500",
]

configured_origins = os.getenv("ALLOWED_ORIGINS", "")

if configured_origins.strip():
    ALLOWED_ORIGINS = [
        origin.strip()
        for origin in configured_origins.split(",")
        if origin.strip()
    ]
else:
    ALLOWED_ORIGINS = DEFAULT_ORIGINS


# ==========================================================
# 4. CREATE FASTAPI APPLICATION
# ==========================================================

app = FastAPI(
    title=APP_NAME,
    description=(
        "An AI-powered learning platform "
        "for students and competitive exam aspirants."
    ),
    version=APP_VERSION,
)


# ==========================================================
# 5. ENABLE CORS
# ==========================================================

app.add_middleware(
    CORSMiddleware,
    allow_origins=ALLOWED_ORIGINS,
    allow_credentials=False,
    allow_methods=["GET", "POST", "OPTIONS"],
    allow_headers=["Content-Type", "Authorization"],
)


# ==========================================================
# 6. OPENAI CLIENT
# ==========================================================

client: Optional[OpenAI] = None

if OPENAI_API_KEY:
    client = OpenAI(
        api_key=OPENAI_API_KEY,
        timeout=60.0,
        max_retries=1,
    )
    logger.info("OpenAI API key is configured.")
else:
    logger.warning("OPENAI_API_KEY is not configured.")


# ==========================================================
# 7. REQUEST MODEL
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
# 8. LANGUAGE CONFIGURATION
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
    "hindi": "Hindi",
}


def get_language(language_code: str) -> str:

    normalized = language_code.strip().lower()

    return LANGUAGES.get(normalized, "English")


# ==========================================================
# 9. AI INSTRUCTIONS
# ==========================================================

def create_instructions(subject: str, language: str) -> str:

    return f"""
You are the educational AI assistant of Learn With Purpose.

Your goal is to help students understand concepts clearly.

SUBJECT:
{subject}

RESPONSE LANGUAGE:
{language}

TEACHING RULES:

1. Explain concepts in simple language.
2. Assume the student may be a beginner.
3. Explain difficult words.
4. Use step-by-step explanations.
5. Give practical examples.
6. Use headings and bullet points where useful.
7. Include formulas when relevant.
8. Explain formulas instead of asking students to memorize them.
9. For programming questions, include code and explain its output.
10. For mathematics, show the calculation steps.
11. For science, explain the underlying concept.
12. For competitive exams, include useful shortcuts only after explaining
    the basic method.
13. Do not invent facts or claim certainty when uncertain.
14. Keep the answer focused on the student's question.

Always respond in {language}.
"""

# ==========================================================
# LEARN WITH PURPOSE
# FastAPI Backend - Part 2 of 2
# ==========================================================


# ==========================================================
# 10. HOME ROUTE
# ==========================================================

@app.get("/")
async def home():

    return {
        "app": APP_NAME,
        "version": APP_VERSION,
        "status": "running",
        "message": "Welcome to Learn With Purpose API"
    }


# ==========================================================
# 11. HEALTH CHECK
# ==========================================================

@app.get("/health")
async def health_check():

    return {
        "status": "healthy",
        "message": "Server is working correctly"
    }


# ==========================================================
# 12. AI STATUS
# ==========================================================

@app.get("/ai-status")
async def ai_status():

    return {
        "app": APP_NAME,
        "ai_provider": "OpenAI",
        "model": OPENAI_MODEL,
        "api_key_configured": bool(OPENAI_API_KEY),
        "status": (
            "configured"
            if OPENAI_API_KEY
            else "not_configured"
        ),
        "note": (
            "This checks whether an API key is configured. "
            "It does not verify the key or available API credits."
        )
    }


# ==========================================================
# 13. APPLICATION INFORMATION
# ==========================================================

@app.get("/info")
async def application_info():

    return {
        "name": APP_NAME,
        "version": APP_VERSION,
        "description": "AI-powered educational platform",
        "features": [
            "AI Learning Assistant",
            "Multiple Subjects",
            "English Language Support",
            "Telugu Language Support",
            "Hindi Language Support",
            "Step-by-Step Explanations",
            "Programming Assistance",
            "Competitive Exam Preparation"
        ]
    }


# ==========================================================
# 14. ASK AI ENDPOINT
# ==========================================================

@app.post("/ask")
async def ask_ai(request: AskRequest):

    # Validate the question.

    question = request.question.strip()

    if not question:

        raise HTTPException(
            status_code=400,
            detail="Please enter a valid question."
        )

    # Check API configuration.

    if client is None:

        raise HTTPException(
            status_code=503,
            detail=(
                "AI service is not configured. "
                "Please add OPENAI_API_KEY in Render environment variables."
            )
        )

    # Prepare subject and language.

    subject = request.subject.strip() or "General Learning"

    language = get_language(request.language)

    instructions = create_instructions(
        subject=subject,
        language=language
    )

    try:

        logger.info(
            "AI request received. Subject: %s, Language: %s",
            subject,
            language
        )

        # Send request to OpenAI.

        response = client.responses.create(
            model=OPENAI_MODEL,
            instructions=instructions,
            input=question
        )

        answer = response.output_text

        if not answer or not answer.strip():

            raise HTTPException(
                status_code=502,
                detail="AI returned an empty response."
            )

        logger.info("AI response generated successfully.")

        return {
            "status": "success",
            "subject": subject,
            "language": language,
            "answer": answer.strip()
        }

    except HTTPException:

        raise

    except AuthenticationError:

        logger.error("OpenAI authentication failed.")

        raise HTTPException(
            status_code=502,
            detail=(
                "OpenAI authentication failed. "
                "Check your API key in Render environment variables."
            )
        )

    except RateLimitError:

        logger.error("OpenAI rate limit or quota error.")

        raise HTTPException(
            status_code=503,
            detail=(
                "OpenAI API quota or rate limit reached. "
                "Check your API usage, billing and limits."
            )
        )

    except APIConnectionError:

        logger.exception("Could not connect to OpenAI.")

        raise HTTPException(
            status_code=503,
            detail="Could not connect to the AI provider. Please try again."
        )

    except APIStatusError as error:

        logger.error(
            "OpenAI API returned status %s",
            error.status_code
        )

        raise HTTPException(
            status_code=502,
            detail=(
                "The AI provider returned an error. "
                "Please check the Render logs and try again."
            )
        )

    except APIError:

        logger.exception("OpenAI API error.")

        raise HTTPException(
            status_code=502,
            detail="An AI provider error occurred. Please try again."
        )

    except Exception:

        logger.exception("Unexpected error in /ask endpoint.")

        raise HTTPException(
            status_code=500,
            detail="An unexpected backend error occurred."
        )


# ==========================================================
# 15. STARTUP MESSAGE
# ==========================================================

@app.on_event("startup")
async def startup_event():

    logger.info("----------------------------------------")
    logger.info("%s backend started.", APP_NAME)
    logger.info("Model: %s", OPENAI_MODEL)
    logger.info("OpenAI key configured: %s", bool(OPENAI_API_KEY))
    logger.info("----------------------------------------")


# ==========================================================
# END OF LEARN WITH PURPOSE BACKEND
# ==========================================================
