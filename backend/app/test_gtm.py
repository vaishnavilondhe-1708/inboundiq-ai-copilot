from agents.gtm_agent import generate_gtm_strategy


lead = {
    "company_name": "ABC Robotics",
    "designation": "Operations Manager",
    "use_case": "Warehouse inventory inspection"
}

qualification = {
    "score": 85,
    "priority": "HOT",
    "authority": "Operations Manager"
}

research = {
    "industry": "Manufacturing and Logistics",
    "pain_points": [
        "Manual inspection",
        "Need automation"
    ]
}

case_study = {
    "matched_case_study": "Warehouse Inventory Inspection using Drones",
    "relevance_score": 90
}


result = generate_gtm_strategy(
    lead,
    qualification,
    research,
    case_study
)

print(result)