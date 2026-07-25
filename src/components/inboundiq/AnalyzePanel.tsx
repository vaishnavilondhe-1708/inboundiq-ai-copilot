import { Loader2, Send, Wand2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

const PLACEHOLDER = `Paste an inbound contact email...

Example:

Hi,

I'm John Smith from ABC Robotics. We are evaluating enterprise drone automation for warehouse inspections and would like to schedule a demo.`;

export function AnalyzePanel({
  value,
  onChange,
  onAnalyze,
  loading,
}: {
  value: string;
  onChange: (v: string) => void;
  onAnalyze: () => void;
  loading: boolean;
}) {
  return (
    <section className="rounded-3xl border border-border bg-card p-6 shadow-[var(--shadow-card)] sm:p-8">
      <div className="mb-5 flex items-start justify-between gap-4">
        <div>
          <div className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-primary/20 bg-primary/5 px-2.5 py-0.5 text-[11px] font-medium text-primary">
            <Wand2 className="h-3 w-3" />
            AI Copilot
          </div>
          <h1 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            Analyze Inbound Lead
          </h1>
          <p className="mt-1.5 text-sm text-muted-foreground">
            Paste an inbound email. Our agents qualify, research, and prep a
            sales-ready handoff in seconds.
          </p>
        </div>
      </div>

      <Textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={PLACEHOLDER}
        className="min-h-[220px] resize-y rounded-2xl border-border bg-background/60 font-mono text-[13px] leading-relaxed focus-visible:ring-primary/40"
        disabled={loading}
      />

      <div className="mt-5 flex flex-col-reverse items-stretch justify-between gap-3 sm:flex-row sm:items-center">
        <p className="text-xs text-muted-foreground">
          Powered by multi-agent research. No data leaves your workspace.
        </p>
        <Button
          size="lg"
          onClick={onAnalyze}
          disabled={loading || !value.trim()}
          className="h-11 gap-2 rounded-xl px-6 text-sm font-medium text-white shadow-[var(--shadow-elegant)] transition-transform hover:-translate-y-0.5"
          style={{ backgroundImage: "var(--gradient-brand)" }}
        >
          {loading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              AI Agents Working...
            </>
          ) : (
            <>
              <Send className="h-4 w-4" />
              Analyze Lead
            </>
          )}
        </Button>
      </div>
    </section>
  );
}
