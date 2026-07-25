from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv

load_dotenv()

from routers.analyze import router as analyze_router


app = FastAPI(
    title="InboundIQ AI",
    version="1.0.0",
    description="AI-Powered Inbound Sales Intelligence Platform"
)


app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


app.include_router(analyze_router)


@app.get("/")
def root():
    return {
        "status": "InboundIQ AI Backend Running",
        "message": "Welcome to InboundIQ AI API 🚀"
    }