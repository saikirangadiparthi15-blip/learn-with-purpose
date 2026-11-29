
import os
import logging
from pathlib import Path

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from dotenv import load_dotenv

from openai import (
    OpenAI,
    APIError,
    APIConnectionError,
    APIStatusError
)

# --------------------------------
# 1. CONFIGURATION
# --------------------------------

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger("learn_with_purpose")

load_dotenv(Path(__file__).with_name(".env"))

api_key = os.getenv("OPENAI_API_KEY")
model_name = os.getenv("OPENAI_MODEL", "gpt-4.1-mini")

client = (
    OpenAI(
        api_key=api_key,
        timeout=30.0,
        max_retries=2
    )
    if api_key
    else None
)

# --------------------------------
# 2. CREATE FASTAPI APPLICATION
# --------------------------------

app = FastAPI(
    title="Learn With Purpose",
    description="Student Learning Guidance Platform",
    version="1.1.0"
)

# --------------------------------
# 3. CONNECT FRONTEND
# --------------------------------

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"]
)

# --------------------------------
# 4. STUDENT QUESTION STRUCTURE
# --------------------------------

class Question(BaseModel):
    question: str = Field(min_length=1, max_length=2000)
    language: str = "en-IN"

# --------------------------------
# 5. HOME API
# --------------------------------

@app.get("/")
def home():
    return {
        "project": "Learn With Purpose",
        "message": "Backend is running successfully!"
    }

# --------------------------------
# 6. HEALTH CHECK
# --------------------------------

@app.get("/health")
def health():
    return {
        "status": "healthy",
        "message": "Server is working correctly"
    }

# --------------------------------
# 7. AI QUESTION API
# --------------------------------

@app.post("/ask")
def ask_question(data: Question):

    question = data.question.strip()

    if not question:
        raise HTTPException(
            status_code=400,
            detail="Please enter a question."
        )

    if client is None:
        raise HTTPException(
            status_code=503,
            detail="OpenAI API key is not configured."
        )

    languages = {
        "en-IN": "simple English",
        "te-IN": "Telugu",
        "hi-IN": "Hindi"
    }

    selected_language = languages.get(
        data.language,
        "simple English"
    )

    instructions = (
        "You are Learn With Purpose, a helpful student learning guide. "
        "Explain topics in simple language. "
        "Explain why students should learn the topic. "
        "Connect it with real-life applications. "
        "Give clear examples and practical learning guidance. "
        "Use simple words suitable for beginners. "
        f"Respond in {selected_language}."
    )

    try:

        response = client.responses.create(
            model=model_name,
            instructions=instructions,
            input=question
        )

        answer = response.output_text

        if not answer:
            raise HTTPException(
                status_code=502,
                detail="AI returned an empty answer."
            )

        logger.info("AI response generated successfully.")

        return {
            "status": "success",
            "question": question,
            "language": data.language,
            "answer": answer
        }

    except APIStatusError as e:

        logger.error(
            "OPENAI ERROR: HTTP %s - %s",
            e.status_code,
            str(e)
        )

        raise HTTPException(
            status_code=502,
            detail="OpenAI rejected the request. Check Render logs."
        )

    except APIConnectionError as e:

        logger.error(
            "OPENAI CONNECTION ERROR: %s",
            str(e)
        )

        raise HTTPException(
            status_code=502,
            detail="Could not connect to the OpenAI service."
        )

    except APIError as e:

        logger.error(
            "OPENAI API ERROR: %s",
            str(e)
        )

        raise HTTPException(
            status_code=502,
            detail="OpenAI service error. Check Render logs."
        )

    except HTTPException:
        raise

    except Exception:

        logger.exception("UNEXPECTED BACKEND ERROR")

        raise HTTPException(
            status_code=500,
            detail="Unexpected backend error. Check Render logs."
        )
