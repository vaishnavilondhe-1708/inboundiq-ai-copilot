import { Building2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { ResultCard, Field } from "../ResultCard";
import type { Research } from "@/lib/api-types";

export function ResearchCard({ data }: { data: Research }) {
  return (
    <ResultCard title="Company Intelligence" icon={Building2} accent="purple">
      <div className="grid grid-cols-2 gap-x-4 gap-y-1">
        <Field label="Industry">{data.industry}</Field>
        <Field label="Headquarters">{data.headquarters}</Field>
        <Field label="Employees">{data.employeeCount}</Field>
      </div>

      <TagBlock label="Products" items={data.products} tone="blue" />
      <TagBlock label="Growth Signals" items={data.growthSignals} tone="emerald" />
      <TagBlock label="Drone Use Cases" items={data.droneUseCases} tone="violet" />

      {data.droneOpportunity ? (
        <div className="mt-3 rounded-xl border border-primary/20 bg-primary/5 p-3">
          <div className="mb-1 text-[11px] font-semibold uppercase tracking-wider text-primary">
            Drone Opportunity
          </div>
          <p className="text-sm leading-relaxed text-foreground">
            {data.droneOpportunity}
          </p>
        </div>
      ) : null}

      {data.recentNews?.length ? (
        <div className="mt-3 border-t border-border/60 pt-3">
          <div className="mb-1.5 text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
            Recent News
          </div>
          <ul className="space-y-1">
            {data.recentNews.map((n) => (
              <li
                key={n}
                className="flex gap-2 text-sm leading-relaxed text-foreground"
              >
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary/60" />
                {n}
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </ResultCard>
  );
}

function TagBlock({
  label,
  items,
  tone,
}: {
  label: string;
  items: string[];
  tone: "blue" | "emerald" | "violet";
}) {
  if (!items?.length) return null;
  const tones: Record<string, string> = {
    blue: "bg-blue-50 text-blue-700 border-blue-100",
    emerald: "bg-emerald-50 text-emerald-700 border-emerald-100",
    violet: "bg-violet-50 text-violet-700 border-violet-100",
  };
  return (
    <div className="mt-3">
      <div className="mb-1.5 text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
        {label}
      </div>
      <div className="flex flex-wrap gap-1.5">
        {items.map((it) => (
          <Badge
            key={it}
            variant="outline"
            className={`rounded-md px-2 py-0.5 text-xs font-normal ${tones[tone]}`}
          >
            {it}
          </Badge>
        ))}
      </div>
    </div>
  );
}
