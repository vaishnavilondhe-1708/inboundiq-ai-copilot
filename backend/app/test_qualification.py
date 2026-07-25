from agents.qualification_agent import qualify_lead


lead = {
    "contact_name": "John Smith",
    "company_name": "ABC Robotics",
    "designation": "Operations Manager",
    "industry": "Robotics",
    "use_case": "Warehouse inventory inspection",
    "pain_points": [
        "Manual inspection process",
        "Need automation"
    ],
    "buying_signals": [
        "Requested demo",
        "Timeline mentioned"
    ]
}


result = qualify_lead(lead)

print(result)