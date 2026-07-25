export interface Qualification {
  leadScore: number;
  priority: "High" | "Medium" | "Low";
  framework: string;
  budget: string;
  authority: string;
  need: string;
  timeline: string;
  confidence: number;
}

export interface Research {
  overview: string;
  industry: string;
  headquarters: string;
  employeeCount: string;
  products: string[];
  recentNews: string[];
  growthSignals: string[];
  droneUseCases: string[];
}

export interface CaseStudy {
  name: string;
  industry: string;
  similarCustomer: string;
  whyItMatches: string;
  similarityScore?: number;
  matchReasons?: string[];
}

export interface GTM {
  motion: "Direct AE" | "Partner-led";
  confidence: number;
  reasoning: string;
}

export interface EmailSequence {
  initialReply: string;
  followUp1: string;
  followUp2: string;
}

export interface Summary {
  executiveSummary: string;
  leadQualification: string;
  companySummary: string;
  buyingSignals: string[];
  recommendedCaseStudy: string;
  nextBestAction: string;
  risks?: string[];
}

export interface Research {
  overview: string;
  industry: string;
  headquarters: string;
  employeeCount: string;
  products: string[];
  recentNews: string[];
  growthSignals: string[];
  droneUseCases: string[];
  droneOpportunity?: string;
}

export interface AnalyzeResponse {
  qualification: Qualification;
  research: Research;
  caseStudy: CaseStudy;
  gtm: GTM;
  emails: EmailSequence;
  summary: Summary;
}
