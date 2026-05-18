from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import re

app = FastAPI(title="Lead Enrichment API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class LeadRequest(BaseModel):
    email_or_domain: str

sample_companies = {
    "shopify.com": {
        "company_name": "Shopify",
        "industry": "Ecommerce",
        "company_size": "Large",
        "lead_score": 90,
        "outreach_angle": "Focus on ecommerce growth, automation, and seller operations."
    },
    "hubspot.com": {
        "company_name": "HubSpot",
        "industry": "Marketing Software",
        "company_size": "Large",
        "lead_score": 88,
        "outreach_angle": "Focus on CRM workflows, marketing automation, and sales enablement."
    },
    "stripe.com": {
        "company_name": "Stripe",
        "industry": "Fintech",
        "company_size": "Large",
        "lead_score": 92,
        "outreach_angle": "Focus on payment operations, developer tools, and revenue workflows."
    }
}

@app.get("/")
def home():
    return {"message": "Lead Enrichment API is running"}

def extract_domain(value: str):
    value = value.strip().lower()

    if "@" in value:
        return value.split("@")[-1]

    value = re.sub(r"https?://", "", value)
    value = value.replace("www.", "")
    value = value.split("/")[0]

    return value

@app.post("/enrich-lead")
def enrich_lead(data: LeadRequest):
    domain = extract_domain(data.email_or_domain)

    if domain in sample_companies:
        company = sample_companies[domain]
    else:
        company_name = domain.split(".")[0].title()

        company = {
            "company_name": company_name,
            "industry": "Unknown",
            "company_size": "Unknown",
            "lead_score": 50,
            "outreach_angle": "Start with a general discovery message focused on saving time or improving operations."
        }

    return {
        "input": data.email_or_domain,
        "domain": domain,
        "company_name": company["company_name"],
        "industry": company["industry"],
        "company_size": company["company_size"],
        "lead_score": company["lead_score"],
        "outreach_angle": company["outreach_angle"]
    }