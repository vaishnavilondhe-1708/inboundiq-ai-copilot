import { BarChart3 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { ResultCard, Field } from "../ResultCard";
import type { Qualification } from "@/lib/api-types";

function priorityColor(p: string) {
  if (p === "High") return "bg-rose-100 text-rose-700 hover:bg-rose-100";
  if (p === "Medium") return "bg-amber-100 text-amber-800 hover:bg-amber-100";
  return "bg-slate-100 text-slate-700 hover:bg-slate-100";
}

function CircularScore({ value }: { value: number }) {
  const pct = Math.max(0, Math.min(100, value));
  const r = 34;
  const c = 2 * Math.PI * r;
  const offset = c - (pct / 100) * c;
  return (
    <div className="relative h-24 w-24 shrink-0">
      <svg viewBox="0 0 80 80" className="h-full w-full -rotate-90">
        <circle
          cx="40"
          cy="40"
          r={r}
          strokeWidth="7"
          className="fill-none stroke-muted"
        />
        <circle
          cx="40"
          cy="40"
          r={r}
          strokeWidth="7"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={offset}
          className="fill-none stroke-primary transition-all duration-700"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-xl font-semibold tabular-nums text-foreground">
          {pct}
        </span>
        <span className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
          / 100
        </span>
      </div>
    </div>
  );
}

export function QualificationCard({ data }: { data: Qualification }) {
  return (
    <ResultCard title="Lead Qualification" icon={BarChart3} accent="blue">
      <div className="mb-4 flex items-center gap-4 rounded-xl border border-border/70 bg-muted/40 p-4">
        <CircularScore value={data.leadScore} />
        <div className="flex flex-col gap-1.5">
          <div className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
            Lead Score
          </div>
          <Badge className={priorityColor(data.priority)}>
            {data.priority} Priority
          </Badge>
          <span className="text-[11px] text-muted-foreground">
            Framework: {data.framework} · Confidence {data.confidence}%
          </span>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-x-4">
        <Field label="Budget">{data.budget}</Field>
        <Field label="Authority">{data.authority}</Field>
        <Field label="Need">{data.need}</Field>
        <Field label="Timeline">{data.timeline}</Field>
      </div>
    </ResultCard>
  );
}
