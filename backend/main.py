
import os
import logging

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from openai import OpenAI, APIError, APIConnectionError, APIStatusError

# ==================================================
# 1. CONFIGURATION
# ==================================================

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger("learn_with_purpose")

APP_NAME = "Learn With Purpose"

OPENAI_API_KEY = os.getenv("OPENAI_API_KEY")
OPENAI_MODEL = os.getenv("OPENAI_MODEL", "gpt-4.1-mini")

# Initialize OpenAI client
client = None

if OPENAI_API_KEY:
    client = OpenAI(
        api_key=OPENAI_API_KEY,
        timeout=60.0,
        max_retries=2
    )
else:
    logger.warning("OPENAI_API_KEY is not configured.")

# ==================================================
# 2. FASTAPI APPLICATION
# ==================================================

app = FastAPI(
    title=APP_NAME,
    description="Voice-First Educational Guidance Platform",
    version="2.0.0"
)

# ==================================================
# 3. CORS CONFIGURATION
# ==================================================

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["GET", "POST", "OPTIONS"],
    allow_headers=["*"]
)

# ==================================================
# 4. REQUEST MODEL
# ==================================================

class Question(BaseModel):

    question: str = Field(
        min_length=1,
        max_length=2000
    )

    language: str = "en-IN"

# ==================================================
# 5. LANGUAGE SETTINGS
# ==================================================

LANGUAGES = {
    "en-IN": "simple English",
    "te-IN": "Telugu",
    "hi-IN": "Hindi"
}

# ==================================================
# 6. HOME ENDPOINT
# ==================================================

@app.get("/")
def home():

    return {
        "project": APP_NAME,
        "status": "running",
        "message": "Backend is running successfully!"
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
# 8. AI CONFIGURATION CHECK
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
            else "OpenAI API key is missing."
        )
    }

# ==================================================
# 9. AI QUESTION ENDPOINT
# ==================================================

@app.post("/ask")
def ask_question(data: Question):

    user_question = data.question.strip()

    if not user_question:
        raise HTTPException(
            status_code=400,
            detail="Please enter a question."
        )

    # Check API key
    if client is None:
        raise HTTPException(
            status_code=503,
            detail="OpenAI API key is not configured in Render."
        )

    # Select language
    selected_language = LANGUAGES.get(
        data.language,
        "simple English"
    )

    # AI instructions
    instructions = f"""
You are Learn With Purpose, an educational AI
assistant designed to guide students.

Your responsibility is to explain educational
topics clearly and simply.

Follow these instructions:

1. Explain concepts from basic to advanced.
2. Use simple words suitable for beginners.
3. Explain why students should learn the topic.
4. Explain real-life applications.
5. Give practical examples.
6. Divide complicated topics into steps.
7. Explain important definitions.
8. Give learning guidance.
9. Avoid unnecessary technical language.
10. Encourage independent thinking.

For educational questions, use this structure
when appropriate:

1. Introduction
2. Definition
3. Explanation
4. Step-by-step learning
5. Real-life applications
6. Examples
7. Summary

Respond in {selected_language}.

Always answer the student's actual question.
"""

    try:

        logger.info("Received an educational question.")

        # OpenAI Responses API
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

        logger.info("AI answer generated successfully.")

        return {
            "status": "success",
            "project": APP_NAME,
            "question": user_question,
            "language": data.language,
            "answer": answer
        }

    except APIStatusError as error:

        logger.error(
            "OpenAI HTTP error: %s",
            error.status_code
        )

        raise HTTPException(
            status_code=502,
            detail=(
                "OpenAI rejected the request. "
                "Check your API key, model access and billing."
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
            detail="OpenAI API error. Check your Render logs."
        )

    except HTTPException:
        raise

    except Exception:

        logger.exception("Unexpected backend error.")

        raise HTTPException(
            status_code=500,
            detail="Unexpected server error. Check Render logs."
        )

# ==================================================
# 10. SERVER STARTUP
# ==================================================

@app.on_event("startup")
def startup_event():

    logger.info("%s backend started.", APP_NAME)

    if client:
        logger.info("OpenAI client is configured.")
    else:
        logger.warning("OpenAI client is not configured.")
