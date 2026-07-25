import { BookOpen } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { ResultCard, Field } from "../ResultCard";
import type { CaseStudy } from "@/lib/api-types";

export function CaseStudyCard({ data }: { data: CaseStudy }) {
  const similarity = data.similarityScore ?? null;
  return (
    <ResultCard title="Recommended Case Study" icon={BookOpen} accent="amber">
      <div className="mb-3 rounded-xl border border-border/70 bg-gradient-to-br from-blue-50/60 to-violet-50/60 p-4">
        <div className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
          FlytBase Case Study
        </div>
        <div className="mt-1 text-base font-semibold text-foreground">
          {data.name}
        </div>
        {similarity !== null ? (
          <div className="mt-3">
            <div className="mb-1 flex items-center justify-between text-[11px] text-muted-foreground">
              <span className="font-medium uppercase tracking-wider">
                Similarity
              </span>
              <span className="font-medium tabular-nums text-foreground">
                {similarity}%
              </span>
            </div>
            <Progress value={similarity} className="h-1.5" />
          </div>
        ) : null}
      </div>
      <div className="grid grid-cols-2 gap-x-4">
        <Field label="Industry">{data.industry}</Field>
        <Field label="Similar Customer">{data.similarCustomer}</Field>
      </div>
      <div className="mt-2 border-t border-border/60 pt-3">
        <div className="mb-1 text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
          Why It Matches
        </div>
        {data.matchReasons?.length ? (
          <ul className="space-y-1">
            {data.matchReasons.map((r) => (
              <li
                key={r}
                className="flex gap-2 text-sm leading-relaxed text-foreground"
              >
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary/60" />
                {r}
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm leading-relaxed text-foreground">
            {data.whyItMatches}
          </p>
        )}
      </div>
    </ResultCard>
  );
}
