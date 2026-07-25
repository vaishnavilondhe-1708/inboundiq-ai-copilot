import json
from services.llm_client import generate_response


def match_case_study(lead_data: dict, research_data: dict):

    prompt = f"""
You are a B2B sales intelligence assistant for FlytBase.

Your task is to identify the most relevant FlytBase-style case study
or solution area based on the lead information.

Lead Information:
{json.dumps(lead_data, indent=2)}

Company Research:
{json.dumps(research_data, indent=2)}

Analyze:
- Industry similarity
- Use case similarity
- Pain point similarity
- Business value

Return ONLY valid JSON.

Format:

{{
    "matched_case_study": "",
    "solution_category": "",
    "relevance_score": 0,
    "why_match": "",
    "customer_value": [],
    "sales_message": ""
}}

Rules:
- Score should be between 0-100.
- Higher score means stronger similarity.
- If exact case study is unavailable, suggest the closest solution category.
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