import json
from services.llm_client import generate_response


def qualify_lead(lead_data: dict):

    prompt = f"""
You are an expert B2B Sales Qualification AI Assistant.

Analyze the inbound lead using BANT and MEDDPICC frameworks.

Lead Information:
{json.dumps(lead_data, indent=2)}

Evaluate:

BANT:
- Budget
- Authority
- Need
- Timeline

MEDDPICC:
- Metrics
- Economic Buyer
- Decision Criteria
- Decision Process
- Pain
- Champion
- Competition

Scoring Rules:

Give a score from 0-100.

90-100 = HOT
- Clear business need
- Strong buying signals
- Decision maker involved
- Clear timeline

60-89 = WARM
- Good potential
- Some information missing

0-59 = COLD
- Weak intent
- No clear requirement

Return ONLY valid JSON.

Format:

{{
    "qualification_framework": "BANT + MEDDPICC",
    "score": 0,
    "priority": "HOT/WARM/COLD",

    "budget": "",
    "authority": "",
    "need": "",
    "timeline": "",

    "metrics": "",
    "economic_buyer": "",
    "decision_criteria": "",
    "decision_process": "",
    "pain": "",
    "champion": "",
    "competition": "",

    "risks": [],

    "reasoning": ""
}}

Rules:
- Do not use markdown.
- Do not add explanations outside JSON.
- If information is missing, write "Unknown".
"""

    try:
        response = generate_response(prompt)

        response = (
            response
            .replace("```json", "")
            .replace("```", "")
            .strip()
        )

        return json.loads(response)

    except json.JSONDecodeError:
        return {
            "error": "Invalid JSON returned by LLM",
            "raw_response": response
        }

    except Exception as e:
        return {
            "error": str(e)
        }