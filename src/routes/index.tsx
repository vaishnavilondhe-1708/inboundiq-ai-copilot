import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { AlertCircle } from "lucide-react";

import { Header } from "@/components/inboundiq/Header";
import { AnalyzePanel } from "@/components/inboundiq/AnalyzePanel";
import {
  WorkflowTimeline,
  type WorkflowStep,
} from "@/components/inboundiq/WorkflowTimeline";
import { CardSkeleton } from "@/components/inboundiq/CardSkeleton";
import { QualificationCard } from "@/components/inboundiq/cards/QualificationCard";
import { ResearchCard } from "@/components/inboundiq/cards/ResearchCard";
import { CaseStudyCard } from "@/components/inboundiq/cards/CaseStudyCard";
import { GTMCard } from "@/components/inboundiq/cards/GTMCard";
import { EmailsCard } from "@/components/inboundiq/cards/EmailsCard";
import { SummaryCard } from "@/components/inboundiq/cards/SummaryCard";
import { analyzeLead } from "@/lib/api";
import type { AnalyzeResponse } from "@/lib/api-types";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "InboundIQ AI — Inbound Sales Intelligence Platform" },
      {
        name: "description",
        content:
          "AI-powered inbound sales intelligence for SDRs and BDRs. Qualify leads, research companies, and generate AE-ready handoffs in seconds.",
      },
      {
        property: "og:title",
        content: "InboundIQ AI — Inbound Sales Intelligence Platform",
      },
      {
        property: "og:description",
        content:
          "AI-powered inbound sales intelligence for SDRs and BDRs. Qualify leads, research companies, and generate AE-ready handoffs in seconds.",
      },
    ],
  }),
  component: Index,
});

const STEP_LABELS = [
  "Email Parsed",
  "Lead Qualified",
  "Company Researched",
  "Case Study Matched",
  "GTM Recommendation",
  "Email Sequence Generated",
  "AE Summary Generated",
];

function Index() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<AnalyzeResponse | null>(null);
  const [activeStep, setActiveStep] = useState(-1);

  const steps: WorkflowStep[] = STEP_LABELS.map((label, i) => ({
    label,
    state: result
      ? "done"
      : loading
        ? i < activeStep
          ? "done"
          : i === activeStep
            ? "active"
            : "pending"
        : "pending",
  }));

  async function onAnalyze() {
    setError(null);
    setResult(null);
    setLoading(true);
    setActiveStep(0);

    const stepInterval = setInterval(() => {
      setActiveStep((s) => (s < STEP_LABELS.length - 1 ? s + 1 : s));
    }, 700);

    try {
      const data = await analyzeLead(email);
      setResult(data);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong");
    } finally {
      clearInterval(stepInterval);
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-[radial-gradient(1200px_600px_at_10%_-10%,oklch(0.95_0.05_270/0.6),transparent),radial-gradient(1000px_500px_at_100%_0%,oklch(0.95_0.05_240/0.5),transparent)]">
      <Header />

      <main className="mx-auto max-w-[1400px] px-4 py-6 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_300px]">
          <div className="space-y-6">
            <AnalyzePanel
              value={email}
              onChange={setEmail}
              onAnalyze={onAnalyze}
              loading={loading}
            />

            {error ? (
              <div className="flex items-start gap-3 rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-800">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                <div>
                  <div className="font-medium">Analysis failed</div>
                  <div className="text-rose-700/90">{error}</div>
                </div>
              </div>
            ) : null}

            {loading && !result ? (
              <section className="grid gap-5 md:grid-cols-2">
                {Array.from({ length: 6 }).map((_, i) => (
                  <CardSkeleton key={i} />
                ))}
              </section>
            ) : null}

            {result ? (
              <section className="grid gap-5 md:grid-cols-2">
                <QualificationCard data={result.qualification} />
                <ResearchCard data={result.research} />
                <CaseStudyCard data={result.caseStudy} />
                <GTMCard data={result.gtm} />
                <EmailsCard data={result.emails} />
                <SummaryCard data={result.summary} />
              </section>
            ) : null}
          </div>

          <aside className="order-first lg:order-none lg:sticky lg:top-24 lg:self-start">
            <WorkflowTimeline steps={steps} />
          </aside>
        </div>
      </main>
    </div>
  );
}

