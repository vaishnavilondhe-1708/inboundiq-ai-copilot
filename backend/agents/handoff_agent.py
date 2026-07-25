import json
from services.llm_client import generate_response


def generate_handoff_summary(
    lead_data: dict,
    qualification_data: dict,
    research_data: dict,
    case_study_data: dict,
    gtm_data: dict
):

    prompt = f"""
You are an AI Sales Assistant preparing an Account Executive handoff.

Create a concise sales briefing from the following information.

Lead:
{json.dumps(lead_data, indent=2)}

Qualification:
{json.dumps(qualification_data, indent=2)}

Research:
{json.dumps(research_data, indent=2)}

Case Study Match:
{json.dumps(case_study_data, indent=2)}

GTM Strategy:
{json.dumps(gtm_data, indent=2)}

Return ONLY valid JSON.

Format:

{{
    "lead_summary": "",
    "company_overview": "",
    "qualification_summary": "",
    "business_problem": "",
    "recommended_solution": "",
    "sales_approach": "",
    "key_talking_points": [],
    "discovery_questions": [],
    "next_action": "",
    "ae_notes": ""
}}

Rules:
- Keep it concise.
- Make it useful for an Account Executive before a sales call.
- Do not add markdown.
- Do not add explanations outside JSON.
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