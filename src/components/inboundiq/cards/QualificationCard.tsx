import { Target } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { ResultCard, Field } from "../ResultCard";
import type { Qualification } from "@/lib/api-types";

function priorityColor(p: string) {
  if (p === "High") return "bg-rose-100 text-rose-700 hover:bg-rose-100";
  if (p === "Medium") return "bg-amber-100 text-amber-800 hover:bg-amber-100";
  return "bg-slate-100 text-slate-700 hover:bg-slate-100";
}

export function QualificationCard({ data }: { data: Qualification }) {
  return (
    <ResultCard title="Lead Qualification" icon={Target} accent="blue">
      <div className="mb-4 flex items-end justify-between gap-4 rounded-xl border border-border/70 bg-muted/40 p-4">
        <div>
          <div className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
            Lead Score
          </div>
          <div className="mt-1 text-3xl font-semibold tabular-nums text-foreground">
            {data.leadScore}
            <span className="ml-1 text-sm font-normal text-muted-foreground">
              / 100
            </span>
          </div>
          <Progress value={data.leadScore} className="mt-2 h-1.5 w-32" />
        </div>
        <div className="flex flex-col items-end gap-1.5">
          <Badge className={priorityColor(data.priority)}>
            {data.priority} Priority
          </Badge>
          <span className="text-[11px] text-muted-foreground">
            Framework: {data.framework}
          </span>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-x-4">
        <Field label="Budget">{data.budget}</Field>
        <Field label="Authority">{data.authority}</Field>
        <Field label="Need">{data.need}</Field>
        <Field label="Timeline">{data.timeline}</Field>
      </div>
      <div className="mt-3 flex items-center justify-between border-t border-border/60 pt-3">
        <span className="text-xs text-muted-foreground">AI Confidence</span>
        <span className="text-xs font-medium text-foreground">
          {data.confidence}%
        </span>
      </div>
    </ResultCard>
  );
}
