from agents.case_study_agent import match_case_study


lead = {
    "company_name": "ABC Robotics",
    "industry": "Robotics",
    "use_case": "Warehouse inventory inspection",
    "pain_points": [
        "Manual inspection",
        "Need automation"
    ]
}


research = {
    "industry": "Manufacturing and Logistics",
    "potential_use_cases": [
        "Warehouse automation",
        "Inventory management"
    ],
    "sales_opportunities": [
        "Drone-based inventory management systems"
    ]
}


result = match_case_study(lead, research)

print(result)