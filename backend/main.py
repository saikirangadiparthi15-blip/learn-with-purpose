
import os
import logging
from contextlib import asynccontextmanager

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from openai import (
    OpenAI,
    APIError,
    APIConnectionError,
    APIStatusError,
)

# ==================================================
# 1. CONFIGURATION
# ==================================================

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger("learn_with_purpose")

APP_NAME = "Learn With Purpose"
VERSION = "3.0.0"

OPENAI_API_KEY = os.getenv("OPENAI_API_KEY", "").strip()
OPENAI_MODEL = os.getenv("OPENAI_MODEL", "gpt-4.1-mini").strip()

client = None

if OPENAI_API_KEY:
    client = OpenAI(
        api_key=OPENAI_API_KEY,
        timeout=60.0,
        max_retries=2
    )
else:
    logger.warning("OpenAI API key is missing.")

# ==================================================
# 2. CORS CONFIGURATION
# ==================================================

allowed_origins = [
    "https://saikirangadiparthi15-blip.github.io",
]

extra_origins = os.getenv("ALLOWED_ORIGINS", "")

if extra_origins:
    allowed_origins.extend(
        origin.strip()
        for origin in extra_origins.split(",")
        if origin.strip()
    )

# ==================================================
# 3. FASTAPI APPLICATION
# ==================================================

@asynccontextmanager
async def lifespan(app: FastAPI):
    logger.info("%s backend started.", APP_NAME)

    if client:
        logger.info("OpenAI client configured.")
    else:
        logger.warning("AI is not configured.")

    yield

    if client:
        client.close()

app = FastAPI(
    title=APP_NAME,
    description="AI-powered Educational Guidance Platform",
    version=VERSION,
    lifespan=lifespan
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=False,
    allow_methods=["GET", "POST", "OPTIONS"],
    allow_headers=["Content-Type", "Authorization"],
)

# ==================================================
# 4. REQUEST MODEL
# ==================================================

class Question(BaseModel):

    question: str = Field(
        min_length=1,
        max_length=2000
    )

    subject: str = Field(
        default="General",
        max_length=100
    )

    language: str = Field(
        default="en-IN",
        max_length=20
    )

# ==================================================
# 5. LANGUAGE SETTINGS
# ==================================================

LANGUAGES = {
    "en-IN": "simple English",
    "English": "simple English",
    "te-IN": "Telugu",
    "Telugu": "Telugu",
    "hi-IN": "Hindi",
    "Hindi": "Hindi"
}

# ==================================================
# 6. HOME ENDPOINT
# ==================================================

@app.get("/")
def home():

    return {
        "project": APP_NAME,
        "version": VERSION,
        "status": "running",
        "message": "Backend is working successfully!"
    }

# ==================================================
# 7. HEALTH CHECK
# ==================================================

@app.get("/health")
def health():

    return {
        "status": "healthy",
        "backend": "online",
        "ai_configured": client is not None,
        "project": APP_NAME
    }

# ==================================================
# 8. AI STATUS
# ==================================================

@app.get("/ai-status")
def ai_status():

    return {
        "project": APP_NAME,
        "ai_configured": client is not None,
        "model": OPENAI_MODEL if client else None,
        "message": (
            "AI configuration detected."
            if client
            else "OPENAI_API_KEY is missing."
        )
    }

# ==================================================
# 9. AI INSTRUCTIONS
# ==================================================

def create_instructions(subject, language):

    return f"""
You are Learn With Purpose, an educational AI
assistant designed to help students learn.

STUDENT SUBJECT:
{subject}

LANGUAGE:
Respond in {language}.

YOUR RESPONSIBILITIES:

1. Explain concepts from basic to advanced.
2. Use simple language for beginners.
3. Explain every important definition.
4. Divide difficult topics into smaller steps.
5. Provide real-life examples.
6. Include practical applications.
7. Help students understand, not memorize.
8. Explain formulas step by step.
9. Provide practice questions when appropriate.
10. Encourage independent thinking.

FOR EDUCATIONAL QUESTIONS, USE THIS FORMAT:

1. Introduction
2. Definition
3. Explanation
4. Step-by-step learning
5. Examples
6. Real-life applications
7. Summary

IMPORTANT:

- Answer the actual question.
- Do not skip important steps.
- Avoid unnecessary technical words.
- Use headings and readable formatting.
- Adapt explanations to the student's level.
"""

# ==================================================
# 10. AI QUESTION ENDPOINT
# ==================================================

@app.post("/ask")
def ask_question(data: Question):

    if client is None:
        raise HTTPException(
            status_code=503,
            detail="AI is not configured. Check OPENAI_API_KEY in Render."
        )

    user_question = data.question.strip()
    selected_subject = data.subject.strip() or "General"

    if not user_question:
        raise HTTPException(
            status_code=400,
            detail="Please enter a question."
        )

    language = LANGUAGES.get(
        data.language.strip(),
        "simple English"
    )

    instructions = create_instructions(
        selected_subject,
        language
    )

    try:

        logger.info(
            "AI request received: subject=%s language=%s",
            selected_subject,
            language
        )

        response = client.responses.create(
            model=OPENAI_MODEL,
            instructions=instructions,
            input=user_question
        )

        answer = response.output_text

        if not answer or not answer.strip():
            raise HTTPException(
                status_code=502,
                detail="AI returned an empty response."
            )

        return {
            "status": "success",
            "project": APP_NAME,
            "subject": selected_subject,
            "question": user_question,
            "language": data.language,
            "answer": answer
        }

    except HTTPException:
        raise

    except APIStatusError as error:

        logger.error(
            "OpenAI request failed. HTTP status: %s",
            error.status_code
        )

        raise HTTPException(
            status_code=502,
            detail=(
                f"OpenAI API request failed "
                f"(HTTP {error.status_code}). "
                "Check API credits, key and model access."
            )
        )

    except APIConnectionError:

        logger.exception("OpenAI connection failed.")

        raise HTTPException(
            status_code=502,
            detail="Unable to connect to OpenAI. Try again later."
        )

    except APIError:

        logger.exception("OpenAI API error.")

        raise HTTPException(
            status_code=502,
            detail="OpenAI service error. Check Render logs."
        )

    except Exception:

        logger.exception("Unexpected backend error.")

        raise HTTPException(
            status_code=500,
            detail="Unexpected server error. Check Render logs."
        )

# ==================================================
# 11. SERVER INFORMATION
# ==================================================

@app.get("/info")
def project_info():

    return {
        "project": APP_NAME,
        "version": VERSION,
        "features": [
            "AI Educational Assistance",
            "Subject-Based Learning",
            "English Language Support",
            "Telugu Language Support",
            "Hindi Language Support",
            "Step-by-Step Explanations",
            "Real-Life Examples"
        ]
    }
