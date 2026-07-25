import json
from services.llm_client import generate_response


def research_company(company_name: str):

    prompt = f"""
You are an expert B2B sales research assistant.

Analyze the following company and generate sales intelligence
for an inbound BDR.

Company Name:
{company_name}

Focus on:
- Industry understanding
- Business model
- Potential drone/software use cases
- Business pain points
- Sales opportunities
- Recommended sales approach

Return ONLY valid JSON.

Format:

{{
    "company_name": "",
    "industry": "",
    "company_description": "",
    "business_model": "",

    "potential_use_cases": [],

    "possible_pain_points": [],

    "sales_opportunities": [],

    "recommended_sales_angle": "",

    "research_confidence": "High/Medium/Low",

    "research_summary": ""
}}

Instructions:
- Make insights useful for a BDR.
- Connect opportunities with drone automation/software wherever relevant.
- If information is unavailable, write "Unknown".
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