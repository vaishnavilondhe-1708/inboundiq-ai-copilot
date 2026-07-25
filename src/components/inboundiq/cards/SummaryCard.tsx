import { FileText, ArrowRight } from "lucide-react";
import { ResultCard } from "../ResultCard";
import type { Summary } from "@/lib/api-types";

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="border-t border-border/60 py-2.5 first:border-t-0 first:pt-0">
      <div className="mb-0.5 text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
        {label}
      </div>
      <div className="text-sm leading-relaxed text-foreground">{children}</div>
    </div>
  );
}

export function SummaryCard({ data }: { data: Summary }) {
  return (
    <ResultCard title="AE Handoff Summary" icon={FileText} accent="purple">
      <Row label="Executive Summary">{data.executiveSummary}</Row>
      <Row label="Lead Qualification">{data.leadQualification}</Row>
      <Row label="Company Summary">{data.companySummary}</Row>
      <Row label="Buying Signals">
        <ul className="space-y-1">
          {data.buyingSignals?.map((s) => (
            <li key={s} className="flex gap-2">
              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary/60" />
              {s}
            </li>
          ))}
        </ul>
      </Row>
      <Row label="Recommended Case Study">{data.recommendedCaseStudy}</Row>
      <div className="mt-3 flex items-start gap-2 rounded-xl border border-primary/20 bg-primary/5 p-3">
        <ArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
        <div>
          <div className="text-[11px] font-semibold uppercase tracking-wider text-primary">
            Next Best Action
          </div>
          <div className="mt-0.5 text-sm text-foreground">
            {data.nextBestAction}
          </div>
        </div>
      </div>
    </ResultCard>
  );
}
