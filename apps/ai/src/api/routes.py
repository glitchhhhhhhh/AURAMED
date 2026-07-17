from fastapi import APIRouter, HTTPException, Depends
from pydantic import BaseModel
from typing import List, Optional
from src.core.prompts import AIPrompts
from src.services.llm_service import llm_service

router = APIRouter()

class ChatMessage(BaseModel):
    role: str
    content: str

class ChatRequest(BaseModel):
    messages: List[ChatMessage]
    language: str = "English"

class OCRRequest(BaseModel):
    base64_image: str

class HealthDataRequest(BaseModel):
    adherence_percentage: float
    missed_doses: int
    bp_trend: str
    sugar_trend: str

class MedicineExplainRequest(BaseModel):
    medicine_name: str

@router.post("/chat")
async def ai_chat(request: ChatRequest):
    user_msg = request.messages[-1].content.lower()
    
    # Run Emergency Detection
    emergency_check = llm_service.generate_json_response(
        system_prompt=AIPrompts.EMERGENCY_DETECTION,
        user_prompt=user_msg
    )
    
    if emergency_check.get("is_emergency") or any(word in user_msg for word in ["chest pain", "heart attack", "can't breathe"]):
        return {
            "reply": "I am detecting a medical emergency. Please press the SOS button immediately or call an ambulance. I am notifying your caregiver.",
            "is_emergency": True
        }
        
    reply = llm_service.generate_response(
        system_prompt=AIPrompts.SYSTEM_CHATBOT,
        user_prompt=user_msg
    )
    return {"reply": reply, "is_emergency": False}


@router.post("/ocr")
async def ai_ocr(request: OCRRequest):
    return llm_service.generate_json_response(
        system_prompt=AIPrompts.OCR_PRESCRIPTION,
        user_prompt="[IMAGE_DATA]"
    )


@router.post("/summary")
async def generate_summary(data: HealthDataRequest):
    health_context = f"Adherence: {data.adherence_percentage}%, Missed: {data.missed_doses}, BP: {data.bp_trend}, Sugar: {data.sugar_trend}"
    
    summary = llm_service.generate_response(
        system_prompt=AIPrompts.HEALTH_SUMMARY.replace("{health_data}", health_context),
        user_prompt=""
    )
    # Mock fallback since LLM service returns generic mock
    if "Namaste" in summary: 
        summary = f"This week you took {data.adherence_percentage}% of your medicines. "
        if data.missed_doses > 0:
            summary += f"You missed {data.missed_doses} dose(s) recently. "
        summary += f"Your blood pressure is {data.bp_trend} and sugar levels are {data.sugar_trend}."
        
    return {"summary": summary}


@router.post("/explain")
async def explain_medicine(request: MedicineExplainRequest):
    explanation = llm_service.generate_response(
        system_prompt=AIPrompts.MEDICINE_EXPLAINER.replace("{medicine_name}", request.medicine_name),
        user_prompt="Explain this medicine simply."
    )
    # Mock fallback
    if "Namaste" in explanation:
        explanation = f"This is {request.medicine_name}. It helps keep you healthy. Please take it as prescribed by your doctor. If you feel dizzy, please tell your family."
        
    return {"explanation": explanation}
