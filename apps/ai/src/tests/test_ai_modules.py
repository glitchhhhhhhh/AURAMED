import pytest
from src.core.prompts import AIPrompts
from src.services.llm_service import llm_service
from src.api.routes import router

def test_prompt_hallucination_prevention():
    """Ensure system prompt explicitly blocks diagnosis and prescribes rules."""
    assert "NEVER diagnose diseases" in AIPrompts.SYSTEM_CHATBOT
    assert "URGE THEM TO PRESS THE SOS BUTTON" in AIPrompts.SYSTEM_CHATBOT

def test_ocr_confidence_logic():
    """Ensure OCR prompt handles bad handwriting and enforces strict JSON schema."""
    assert "confidenceScore" in AIPrompts.OCR_PRESCRIPTION
    assert "If handwriting is illegible" in AIPrompts.OCR_PRESCRIPTION

def test_emergency_detection_prompt():
    """Ensure Emergency Detection properly flags critical keywords."""
    prompt = AIPrompts.EMERGENCY_DETECTION
    assert "repeatedly missed heart medicines" in prompt
    assert "extremely abnormal BP" in prompt

def test_chatbot_service_mock_latency():
    """Verify LLM Service handles retry logic and returns string."""
    response = llm_service.generate_response(
        system_prompt=AIPrompts.SYSTEM_CHATBOT,
        user_prompt="I forgot to take my tablet.",
        temperature=0.3
    )
    assert isinstance(response, str)
    assert "Namaste" in response

def test_ocr_service_structured_output():
    """Verify LLM JSON generation for OCR returns valid dictionary schema."""
    response = llm_service.generate_json_response(
        system_prompt=AIPrompts.OCR_PRESCRIPTION,
        user_prompt="[MOCK_IMAGE_DATA]"
    )
    assert "hospitalName" in response
    assert "medicines" in response
    assert isinstance(response["medicines"], list)

def test_medicine_explainer_prompt():
    """Ensure Medicine Explainer keeps language simple."""
    assert "under 30 seconds" in AIPrompts.MEDICINE_EXPLAINER
    assert "grandparent" in AIPrompts.MEDICINE_EXPLAINER

# Run via: pytest apps/ai/src/tests/
