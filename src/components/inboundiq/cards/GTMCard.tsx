import { Target } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { ResultCard } from "../ResultCard";
import type { GTM } from "@/lib/api-types";

export function GTMCard({ data }: { data: GTM }) {
  return (
    <ResultCard title="Go-To-Market Recommendation" icon={Target} accent="emerald">
      <div className="mb-4 rounded-xl border border-border/70 bg-muted/40 p-4">
        <div className="mb-2 flex items-center justify-between">
          <span className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
            Recommended Motion
          </span>
          <Badge
            className={
              data.motion === "Direct AE"
                ? "bg-blue-100 text-blue-700 hover:bg-blue-100"
                : "bg-violet-100 text-violet-700 hover:bg-violet-100"
            }
          >
            {data.motion}
          </Badge>
        </div>
        <div className="flex items-center gap-3">
          <Progress value={data.confidence} className="h-1.5 flex-1" />
          <span className="text-xs font-medium tabular-nums text-foreground">
            {data.confidence}%
          </span>
        </div>
      </div>
      <div className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
        Reasoning
      </div>
      <p className="mt-1 text-sm leading-relaxed text-foreground">
        {data.reasoning}
      </p>
    </ResultCard>
  );
}
