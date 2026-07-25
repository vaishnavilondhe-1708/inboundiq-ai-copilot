import json
from services.llm_client import generate_response


def generate_gtm_strategy(
    lead_data: dict,
    qualification_data: dict,
    research_data: dict,
    case_study_data: dict
):

    prompt = f"""
You are an expert B2B Go-To-Market strategist for FlytBase.

Create a sales approach strategy for this inbound lead.

Lead Information:
{json.dumps(lead_data, indent=2)}

Qualification Data:
{json.dumps(qualification_data, indent=2)}

Company Research:
{json.dumps(research_data, indent=2)}

Matched Case Study:
{json.dumps(case_study_data, indent=2)}

Analyze:
- Who should be targeted
- Best sales motion
- Communication channels
- Opening sales message
- Discovery questions
- Next actions

Return ONLY valid JSON.

Format:

{{
    "recommended_motion": "",
    "target_persona": "",
    "channel": [],
    "first_message_angle": "",
    "discovery_questions": [],
    "next_steps": [],
    "reasoning": ""
}}

Rules:
- Make recommendations specific to this lead.
- Align with FlytBase drone automation solutions.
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