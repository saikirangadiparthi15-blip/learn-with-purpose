
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

# Create FastAPI application
app = FastAPI(
    title="Learn With Purpose",
    description="Student Learning Guidance Platform",
    version="1.0.0"
)

# Connect frontend with backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"]
)


# Question structure
class Question(BaseModel):
    question: str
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


# Student question API
@app.post("/ask")
def ask_question(data: Question):
    return {
        "question": data.question,
        "language": data.language,
        "answer": (
            "Your question has been received successfully. "
            "AI integration will be added in the next stage."
        )
    }
