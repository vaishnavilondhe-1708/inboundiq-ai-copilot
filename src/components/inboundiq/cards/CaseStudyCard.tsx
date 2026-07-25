import { BookMarked } from "lucide-react";
import { ResultCard, Field } from "../ResultCard";
import type { CaseStudy } from "@/lib/api-types";

export function CaseStudyCard({ data }: { data: CaseStudy }) {
  return (
    <ResultCard title="Recommended Case Study" icon={BookMarked} accent="amber">
      <div className="mb-3 rounded-xl border border-border/70 bg-gradient-to-br from-blue-50/60 to-violet-50/60 p-4">
        <div className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
          FlytBase Case Study
        </div>
        <div className="mt-1 text-base font-semibold text-foreground">
          {data.name}
        </div>
      </div>
      <div className="grid grid-cols-2 gap-x-4">
        <Field label="Industry">{data.industry}</Field>
        <Field label="Similar Customer">{data.similarCustomer}</Field>
      </div>
      <div className="mt-2 border-t border-border/60 pt-3">
        <div className="mb-1 text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
          Why It Matches
        </div>
        <p className="text-sm leading-relaxed text-foreground">
          {data.whyItMatches}
        </p>
      </div>
    </ResultCard>
  );
}
