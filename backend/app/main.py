import os
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.analyse import router as analyse_router
from app.api.recommendations import router as recommendations_router

app = FastAPI(
    title="BriefReady API",
    description="AI-powered Website Requirement Analysis Platform",
    version="1.0.0"
)


# CORS Configuration
frontend_origins = os.getenv(
    "FRONTEND_URL",
    "http://localhost:5173"
).split(",")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[origin.strip() for origin in frontend_origins],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)


app.include_router(analyse_router)
app.include_router(recommendations_router)


@app.get("/")
def home():
    return {
        "message": "Welcome to BriefReady Backend!",
        "status": "Running successfully"
    }


@app.get("/health")
def health_check():
    return {
        "status": "healthy",
        "project": "BriefReady"
    }