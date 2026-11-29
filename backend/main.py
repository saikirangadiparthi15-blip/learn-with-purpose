
import os
from pathlib import Path

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from dotenv import load_dotenv
from openai import OpenAI, APIError

# Load environment variables
load_dotenv(Path(__file__).with_name(".env"))

api_key = os.getenv("OPENAI_API_KEY")
model_name = os.getenv("OPENAI_MODEL", "gpt-4.1-mini")

client = OpenAI(api_key=api_key) if api_key else None

# Create FastAPI application
app = FastAPI(
    title="Learn With Purpose",
    description="Student Learning Guidance Platform",
    version="1.0.0"
)

# Frontend connection
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"]
)


# Student question structure
class Question(BaseModel):
    question: str = Field(min_length=1, max_length=2000)
    language: str = "en-IN"


# Home API
@app.get("/")
def home():
    return {
        "project": "Learn With Purpose",
        "message": "Backend is running successfully!"
    }


# Health check API
@app.get("/health")
def health():
    return {
        "status": "healthy",
        "message": "Server is working correctly"
    }


# AI question API
@app.post("/ask")
def ask_question(data: Question):

    question = data.question.strip()

    if not question:
        raise HTTPException(
            status_code=400,
            detail="Please enter a question."
        )

    if client is None:
        return {
            "status": "not_configured",
            "question": question,
            "answer": (
                "AI service is not configured yet. "
                "Please configure the backend API key."
            )
        }

    languages = {
        "en-IN": "simple English",
        "te-IN": "Telugu",
        "hi-IN": "Hindi"
    }

    selected_language = languages.get(
        data.language, "simple English"
    )

    instructions = (
        "You are Learn With Purpose, a helpful student learning guide. "
        "Explain topics in simple language. "
        "Explain why students should learn the topic. "
        "Connect it with real-life applications. "
        "Give clear examples and practical learning guidance. "
        f"Respond in {selected_language}."
    )

    try:
        response = client.responses.create(
            model=model_name,
            instructions=instructions,
            input=question
        )

        return {
            "status": "success",
            "question": question,
            "language": data.language,
            "answer": response.output_text
        }

    except APIError:
        raise HTTPException(
            status_code=502,
            detail="AI service error. Please try again later."
        )
