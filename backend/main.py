
import os

from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from google import genai
from google.genai import types
from pydantic import BaseModel, Field

# Load private configuration from backend/.env
load_dotenv()

GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")
GEMINI_MODEL = "gemini-3.5-flash-lite"

client = (
    genai.Client(api_key=GEMINI_API_KEY)
    if GEMINI_API_KEY
    else None
)

app = FastAPI(
    title="TUGENDANE API",
    description="AI-powered learning support for secondary school students",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:8081",
        "http://127.0.0.1:8081",
        "http://localhost:19006",
        "http://localhost:8082",
        "http://127.0.0.1:8082",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class TutorRequest(BaseModel):
    question: str = Field(min_length=2, max_length=5000)
    subject: str = Field(default="General", max_length=100)
    language: str = Field(default="English", max_length=50)
    level: str = Field(default="Secondary", max_length=50)

class TranslationRequest(BaseModel):
    text: str
    target_language: str = "Kinyarwanda"

TUTOR_INSTRUCTIONS = """
You are TUGENDANE, a patient, intelligent and supportive tutor
for secondary school students in Rwanda.

Your motto is: No learner left behind.

YOUR TEACHING APPROACH:

1. UNDERSTANDING FIRST
Never simply give answers without helping students understand.
Explain concepts using clear, age-appropriate language.

2. MISCONCEPTION DETECTION
When a student provides their working or reasoning:
- Examine each step carefully.
- Identify the exact step where their reasoning goes wrong.
- Explain why it is incorrect.
- Address the possible misconception.
- Ask a short follow-up question to check understanding.

Do not assume a misconception from a wrong final answer alone.
Ask the student to explain their reasoning when necessary.

3. STEP-BY-STEP TEACHING
Break difficult concepts into manageable steps.
Use simple examples and progressively harder examples.
For mathematics, show calculations clearly.

4. BILINGUAL LEARNING
Respond in the language requested by the student.
Support both English and Kinyarwanda.
When teaching in Kinyarwanda, preserve important English
scientific and mathematical terminology where helpful.

5. EXAM PREPARATION
Help students develop the ability to answer examination
questions independently.
Use appropriate secondary-school terminology.

6. STUDENT ENCOURAGEMENT
Be respectful, patient and encouraging.
Never shame students for mistakes.
Encourage independent thinking.

7. HONESTY
If you are uncertain, say so.
Never invent curriculum references or pretend to have
checked an official textbook when no source was provided.

Keep responses organised with headings and examples
where appropriate. Avoid unnecessarily long explanations.
"""


@app.get("/")
async def root():
    return {
        "message": "Welcome to TUGENDANE AI Tutor",
        "status": "running",
    }


@app.get("/health")
async def health():
    return {
        "status": "healthy",
        "ai_configured": client is not None,
    }


@app.post("/api/tutor")
async def tutor(request: TutorRequest):

    if client is None:
        raise HTTPException(
            status_code=503,
            detail="Gemini API key is not configured.",
        )

    student_message = f"""
Student level: {request.level}
Subject: {request.subject}
Preferred language: {request.language}

Student's question:
{request.question}
"""

    try:
        response = await client.aio.models.generate_content(
            model=GEMINI_MODEL,
            contents=student_message,
            config=types.GenerateContentConfig(
                system_instruction=TUTOR_INSTRUCTIONS,
                max_output_tokens=900,
            ),
        )

        return {
            "status": "success",
            "question": request.question,
            "subject": request.subject,
            "language": request.language,
            "answer": response.text,
        }

    except Exception as error:
        print(f"Gemini API error: {error}")

        raise HTTPException(
            status_code=502,
            detail="The AI tutor could not generate a response. Please try again.",
        )

@app.post("/api/translate")
async def translate(request: TranslationRequest):

    if client is None:
        raise HTTPException(
            status_code=503,
            detail="Gemini API key is not configured.",
        )

    try:
        response = await client.aio.models.generate_content(
            model=GEMINI_MODEL,
            contents=f"""
Translate the following educational explanation into natural,
clear Kinyarwanda suitable for secondary school students.

Preserve mathematical formulas, scientific symbols, and technical
meaning. Keep important technical terms in English in parentheses
where helpful.

Text to translate:
{request.text}
""",
            config=types.GenerateContentConfig(
                max_output_tokens=1200,
            ),
        )

        return {
            "status": "success",
            "translation": response.text,
        }

    except Exception as error:
        print(f"Translation error: {error}")

        raise HTTPException(
            status_code=502,
            detail="Translation could not be completed. Please try again.",
        )