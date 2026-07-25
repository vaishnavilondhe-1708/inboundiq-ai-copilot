import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export function ResultCard({
  title,
  icon: Icon,
  accent = "blue",
  children,
  className,
  action,
}: {
  title: string;
  icon: LucideIcon;
  accent?: "blue" | "purple" | "emerald" | "amber";
  children: ReactNode;
  className?: string;
  action?: ReactNode;
}) {
  const accents: Record<string, string> = {
    blue: "bg-blue-50 text-blue-600 ring-blue-100",
    purple: "bg-violet-50 text-violet-600 ring-violet-100",
    emerald: "bg-emerald-50 text-emerald-600 ring-emerald-100",
    amber: "bg-amber-50 text-amber-700 ring-amber-100",
  };
  return (
    <div
      className={cn(
        "flex flex-col rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-card)]",
        className,
      )}
    >
      <div className="mb-4 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span
            className={cn(
              "flex h-8 w-8 items-center justify-center rounded-lg ring-1 ring-inset",
              accents[accent],
            )}
          >
            <Icon className="h-4 w-4" strokeWidth={2.25} />
          </span>
          <h3 className="text-[15px] font-semibold tracking-tight text-foreground">
            {title}
          </h3>
        </div>
        {action}
      </div>
      <div className="flex-1">{children}</div>
    </div>
  );
}

export function Field({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1 py-1.5">
      <span className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
        {label}
      </span>
      <span className="text-sm text-foreground">{children}</span>
    </div>
  );
}
