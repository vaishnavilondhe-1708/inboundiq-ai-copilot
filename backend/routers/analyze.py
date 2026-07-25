from fastapi import APIRouter

from schemas.request import AnalyzeRequest
from schemas.response import AnalyzeResponse

from agents.email_parser import parse_email
from agents.qualification_agent import qualify_lead
from agents.research_agent import research_company
from agents.case_study_agent import match_case_study
from agents.gtm_agent import generate_gtm_strategy
from agents.handoff_agent import generate_handoff_summary


router = APIRouter(tags=["Analyze"])


@router.post("/analyze", response_model=AnalyzeResponse)
async def analyze(request: AnalyzeRequest):

    # 1. Extract lead information from email
    lead_data = parse_email(request.email)

    # 2. Qualify lead using BANT + MEDDPICC
    qualification = qualify_lead(lead_data)

    # 3. Research company
    company_name = lead_data.get("company_name", "Unknown")
    research = research_company(company_name)

    # 4. Match relevant FlytBase case study
    case_study = match_case_study(
        lead_data,
        research
    )

    # 5. Generate GTM strategy
    gtm = generate_gtm_strategy(
        lead_data,
        qualification,
        research,
        case_study
    )

    # 6. Generate AE handoff summary
    summary = generate_handoff_summary(
        lead_data,
        qualification,
        research,
        case_study,
        gtm
    )

    return {
        "qualification": qualification,
        "research": research,
        "caseStudy": case_study,
        "gtm": gtm,
        "emails": {},
        "summary": summary
    }