# InboundIQ AI 🚀
## AI-Powered Inbound BDR Assistant

InboundIQ AI is an AI-native sales intelligence platform that automates the inbound BDR workflow. It analyzes incoming lead emails, qualifies prospects using BANT + MEDDPICC frameworks, researches opportunities, recommends sales strategies, matches relevant case studies, and generates actionable sales insights.

Built for the FlytBase Inbound BDR Hiring Hackathon.

---

# Problem Statement

Inbound BDR teams spend significant time manually:

- Understanding inbound customer requests
- Researching companies
- Qualifying leads
- Identifying customer pain points
- Preparing follow-up strategies

InboundIQ AI automates this workflow by transforming unstructured inbound emails into structured sales intelligence.

---

# Features

## 1. AI Lead Qualification

Automatically extracts:

- Lead information
- Buyer role
- Business need
- Pain points
- Buying signals
- Timeline
- Qualification score

Framework:

- BANT
- MEDDPICC

---

## 2. Company Intelligence

Generates:

- Industry understanding
- Business context
- Possible use cases
- Customer pain points
- Sales opportunities

---

## 3. Case Study Matching

Matches inbound opportunities with relevant solutions based on:

- Industry similarity
- Use-case similarity
- Pain-point similarity

---

## 4. GTM Recommendation

Provides:

- Recommended sales motion
- Target persona
- Communication channels
- Discovery questions
- Next steps

---

## 5. Sales Summary Generation

Creates AE-ready summaries containing:

- Lead overview
- Qualification status
- Recommended solution
- Talking points
- Risks
- Next action

---

# Architecture

```mermaid
flowchart TD

A[Inbound Lead Email]

A --> B[React Frontend]

B --> C[FastAPI Backend]

C --> D[Email Parser Agent]

D --> E[Qualification Agent]

D --> F[Research Agent]

D --> G[Case Study Matching Agent]

D --> H[GTM Recommendation Agent]

E --> I[Structured Sales Intelligence]

F --> I
G --> I
H --> I

I --> B
```

---

# Tech Stack

## Frontend

- React
- TypeScript
- Vite
- Tailwind CSS
- shadcn/ui

## Backend

- FastAPI
- Python
- Pydantic
- SQLAlchemy

## AI

- LLM-based agent workflow
- Structured prompting
- BANT + MEDDPICC reasoning

## Database / Cloud

- Supabase
- PostgreSQL

---

# Project Structure

```
InboundIQ-AI

├── backend
│   ├── app
│   │   └── main.py
│   │
│   ├── agents
│   │   ├── email_parser.py
│   │   ├── qualification_agent.py
│   │   └── ...
│   │
│   ├── routers
│   │   └── analyze.py
│   │
│   ├── schemas
│   │
│   ├── services
│   │
│   └── requirements.txt
│
├── frontend
│   ├── src
│   ├── components
│   └── package.json
│
└── Submission.md
```

---

# Running Locally

## Backend Setup

Navigate:

```bash
cd backend
```

Create environment:

```bash
python -m venv venv
```

Activate:

Windows:

```bash
venv\Scripts\activate
```

Linux:

```bash
source venv/bin/activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Create `.env`:

```
GEMINI_API_KEY=your_api_key
SUPABASE_URL=your_url
SUPABASE_KEY=your_key
```

Run backend:

```bash
uvicorn app.main:app --reload
```

Backend runs at:

```
http://127.0.0.1:8000
```

Swagger:

```
http://127.0.0.1:8000/docs
```

---

## Frontend Setup

Navigate:

```bash
cd frontend
```

Install packages:

```bash
npm install
```

Create environment:

```
VITE_API_BASE_URL=http://127.0.0.1:8000
```

Run:

```bash
npm run dev
```

Frontend:

```
http://localhost:5173
```

---

# API Usage

## Analyze Lead

Endpoint:

```
POST /analyze
```

Request:

```json
{
  "email": "Hi, I am John from ABC Robotics. We need drone solutions for warehouse inventory inspection."
}
```

Response:

```json
{
  "qualification": {
    "leadScore": 100,
    "priority": "Warm",
    "framework": "BANT + MEDDPICC"
  },
  "research": {},
  "caseStudy": {},
  "gtm": {},
  "emails": {},
  "summary": {}
}
```

---

# Example Workflow

Input:

```
Inbound customer email
```

↓

AI Analysis

↓

Output:

```
Lead Score
Qualification
Company Insights
Solution Recommendation
Sales Strategy
Follow-up Actions
```

---

# Deployment

Frontend:

```
Vercel
```

Backend:

```
Render
```

Production architecture:

```
Vercel Frontend
        |
        |
        ↓
FastAPI Backend
        |
        |
        ↓
AI Services + Database
```

---

# Future Improvements

- Real-time CRM integration
- Salesforce/HubSpot sync
- Automated email sending
- Web research agent
- Lead scoring optimization
- Conversation intelligence

---

# Author

Vaishnavi Londhe

AI & Data Science Engineering

GitHub:
https://github.com/vaishnavilondhe-1708
