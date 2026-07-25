import { createFileRoute } from "@tanstack/react-router";

const SYSTEM_PROMPT = `You are InboundIQ AI, an enterprise inbound sales intelligence engine for FlytBase (an enterprise drone automation platform).
Given a raw inbound contact email, produce a rigorous, sales-ready analysis as STRICT JSON matching this TypeScript type:

{
  "qualification": {
    "leadScore": number (0-100),
    "priority": "High" | "Medium" | "Low",
    "framework": "BANT",
    "budget": string,
    "authority": string,
    "need": string,
    "timeline": string,
    "confidence": number (0-100)
  },
  "research": {
    "overview": string,
    "industry": string,
    "headquarters": string,
    "employeeCount": string,
    "products": string[],
    "recentNews": string[],
    "growthSignals": string[],
    "droneUseCases": string[],
    "droneOpportunity": string
  },
  "caseStudy": {
    "name": string,
    "industry": string,
    "similarCustomer": string,
    "whyItMatches": string,
    "similarityScore": number (0-100),
    "matchReasons": string[] (3-4 short bullets)
  },
  "gtm": {
    "motion": "Direct AE" | "Partner-led",
    "confidence": number (0-100),
    "reasoning": string
  },
  "emails": {
    "initialReply": string,
    "followUp1": string,
    "followUp2": string
  },
  "summary": {
    "executiveSummary": string,
    "leadQualification": string,
    "companySummary": string,
    "buyingSignals": string[],
    "recommendedCaseStudy": string,
    "nextBestAction": string,
    "risks": string[] (2-4 short items)
  }
}

Rules:
- Infer plausible research grounded in the sender's company and industry cues. If unknown, produce best-effort informed estimates and mark uncertainty in "confidence".
- Emails should be crisp, executive-tone, personalized to the sender and company. No em dashes. Sign as "FlytBase Sales".
- Return ONLY valid JSON. No markdown, no prose, no code fences.`;

export const Route = createFileRoute("/api/analyze")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        try {
          const body = (await request.json()) as { email?: string };
          const email = (body.email ?? "").trim();
          if (!email) {
            return new Response(JSON.stringify({ error: "email is required" }), {
              status: 400,
              headers: { "Content-Type": "application/json" },
            });
          }

          const apiKey = process.env.LOVABLE_API_KEY;
          if (!apiKey) {
            return new Response(
              JSON.stringify({ error: "LOVABLE_API_KEY is not configured" }),
              { status: 500, headers: { "Content-Type": "application/json" } },
            );
          }

          const aiRes = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
            method: "POST",
            headers: {
              Authorization: `Bearer ${apiKey}`,
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              model: "google/gemini-2.5-flash",
              messages: [
                { role: "system", content: SYSTEM_PROMPT },
                { role: "user", content: `Inbound email:\n\n${email}` },
              ],
              response_format: { type: "json_object" },
            }),
          });

          if (!aiRes.ok) {
            const errText = await aiRes.text();
            return new Response(
              JSON.stringify({ error: "AI gateway error", detail: errText }),
              { status: 502, headers: { "Content-Type": "application/json" } },
            );
          }

          const data = (await aiRes.json()) as {
            choices?: { message?: { content?: string } }[];
          };
          const content = data.choices?.[0]?.message?.content ?? "";

          let parsed: unknown;
          try {
            parsed = JSON.parse(content);
          } catch {
            const match = content.match(/\{[\s\S]*\}/);
            if (!match) {
              return new Response(
                JSON.stringify({ error: "Failed to parse AI response", raw: content }),
                { status: 502, headers: { "Content-Type": "application/json" } },
              );
            }
            parsed = JSON.parse(match[0]);
          }

          return new Response(JSON.stringify(parsed), {
            status: 200,
            headers: { "Content-Type": "application/json" },
          });
        } catch (err) {
          const message = err instanceof Error ? err.message : "Unknown error";
          return new Response(JSON.stringify({ error: message }), {
            status: 500,
            headers: { "Content-Type": "application/json" },
          });
        }
      },
    },
  },
});
