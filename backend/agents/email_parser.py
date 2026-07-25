import json
from services.llm_client import generate_response


def parse_email(email: str):

    prompt = f"""
You are an AI Sales Assistant.

Extract structured information from the inbound sales email.

Return ONLY valid JSON.
Do not add markdown or explanations.

JSON format:

{{
"contact_name":"",
"company_name":"",
"designation":"",
"industry":"",
"location":"",
"use_case":"",
"pain_points":[],
"buying_signals":[]
}}

Email:
{email}
"""

    try:
        response = generate_response(prompt)

        # Remove markdown if model returns ```json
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