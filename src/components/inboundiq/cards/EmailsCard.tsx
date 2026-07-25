import { useState } from "react";
import { Mail, Copy, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ResultCard } from "../ResultCard";
import type { EmailSequence } from "@/lib/api-types";

function EmailPane({ body }: { body: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="relative rounded-xl border border-border/70 bg-muted/30 p-4">
      <Button
        size="sm"
        variant="outline"
        className="absolute right-3 top-3 h-7 gap-1 rounded-md px-2 text-xs"
        onClick={() => {
          void navigator.clipboard.writeText(body);
          setCopied(true);
          setTimeout(() => setCopied(false), 1500);
        }}
      >
        {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
        {copied ? "Copied" : "Copy"}
      </Button>
      <pre className="whitespace-pre-wrap pr-16 font-sans text-[13px] leading-relaxed text-foreground">
        {body}
      </pre>
    </div>
  );
}

export function EmailsCard({ data }: { data: EmailSequence }) {
  return (
    <ResultCard title="Adaptive Email Sequence" icon={Mail} accent="blue">
      <Tabs defaultValue="initial">
        <TabsList className="grid w-full grid-cols-3 rounded-lg">
          <TabsTrigger value="initial" className="text-xs">
            Initial Reply
          </TabsTrigger>
          <TabsTrigger value="f1" className="text-xs">
            Follow-up 1
          </TabsTrigger>
          <TabsTrigger value="f2" className="text-xs">
            Follow-up 2
          </TabsTrigger>
        </TabsList>
        <TabsContent value="initial" className="mt-3">
          <EmailPane body={data.initialReply} />
        </TabsContent>
        <TabsContent value="f1" className="mt-3">
          <EmailPane body={data.followUp1} />
        </TabsContent>
        <TabsContent value="f2" className="mt-3">
          <EmailPane body={data.followUp2} />
        </TabsContent>
      </Tabs>
    </ResultCard>
  );
}
