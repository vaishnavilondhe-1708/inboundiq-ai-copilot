from pydantic import BaseModel
from typing import Dict, Any

class AnalyzeResponse(BaseModel):
    qualification: Dict[str, Any]
    research: Dict[str, Any]
    caseStudy: Dict[str, Any]
    gtm: Dict[str, Any]
    emails: Dict[str, Any]
    summary: Dict[str, Any]