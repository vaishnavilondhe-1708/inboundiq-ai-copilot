from services.llm_client import generate_response

response = generate_response(
    "Explain FlytBase in one sentence"
)

print(response)