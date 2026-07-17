from fastapi import FastAPI
from src.api.routes import router

app = FastAPI(
    title="AuraMed AI Engine",
    description="Production AI Microservice for AuraMed.",
    version="1.0.0"
)

# In production, add CORS middleware here if needed

app.include_router(router, prefix="/api/ai")

@app.get("/health")
def health_check():
    return {"status": "ok", "service": "AuraMed AI Engine"}
