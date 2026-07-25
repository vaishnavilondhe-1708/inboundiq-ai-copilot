from agents.handoff_agent import generate_handoff_summary


lead = {
    "contact_name": "John Smith",
    "company_name": "ABC Robotics",
    "designation": "Operations Manager",
    "industry": "Robotics",
    "use_case": "Warehouse inventory inspection",
    "pain_points": [
        "Manual inspection process",
        "Need automation"
    ]
}


qualification = {
    "score": 85,
    "priority": "HOT",
    "authority": "Operations Manager",
    "need": "Warehouse inventory automation",
    "timeline": "Next week"
}


research = {
    "industry": "Manufacturing and Logistics",
    "company_description": "Robotics company providing automation solutions",
    "potential_use_cases": [
        "Warehouse automation",
        "Inventory management"
    ],
    "possible_pain_points": [
        "Manual processes",
        "High labor costs"
    ]
}


case_study = {
    "matched_case_study": "Warehouse Inventory Inspection using Drones",
    "solution_category": "Drone-based Inventory Management",
    "relevance_score": 90,
    "customer_value": [
        "Reduced manual labor",
        "Improved inventory accuracy"
    ]
}


gtm = {
    "recommended_motion": "Consultative Selling",
    "target_persona": "Operations Manager",
    "channel": [
        "Email",
        "Phone"
    ],
    "first_message_angle": "Address manual inspection pain points with drone automation",
    "next_steps": [
        "Schedule demo",
        "Share case study"
    ]
}


result = generate_handoff_summary(
    lead,
    qualification,
    research,
    case_study,
    gtm
)


print(result)