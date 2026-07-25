import { Check, Loader2, Circle } from "lucide-react";
import { cn } from "@/lib/utils";

export type StepState = "pending" | "active" | "done";

export interface WorkflowStep {
  label: string;
  state: StepState;
}

export function WorkflowTimeline({ steps }: { steps: WorkflowStep[] }) {
  return (
    <div className="rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-card)]">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-sm font-semibold text-foreground">AI Workflow</h3>
        <span className="text-[11px] uppercase tracking-wider text-muted-foreground">
          Timeline
        </span>
      </div>
      <ol className="space-y-1">
        {steps.map((step, i) => (
          <li key={step.label} className="relative flex items-start gap-3 py-2">
            {i < steps.length - 1 && (
              <span
                aria-hidden
                className={cn(
                  "absolute left-[11px] top-7 h-full w-px",
                  step.state === "done" ? "bg-primary/40" : "bg-border",
                )}
              />
            )}
            <span
              className={cn(
                "z-10 mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border",
                step.state === "done" &&
                  "border-transparent bg-primary text-primary-foreground",
                step.state === "active" &&
                  "border-primary/40 bg-primary/10 text-primary",
                step.state === "pending" &&
                  "border-border bg-background text-muted-foreground",
              )}
            >
              {step.state === "done" ? (
                <Check className="h-3.5 w-3.5" strokeWidth={3} />
              ) : step.state === "active" ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Circle className="h-2 w-2 fill-current" />
              )}
            </span>
            <span
              className={cn(
                "text-sm leading-6",
                step.state === "done" && "text-foreground",
                step.state === "active" && "font-medium text-foreground",
                step.state === "pending" && "text-muted-foreground",
              )}
            >
              {step.label}
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}
