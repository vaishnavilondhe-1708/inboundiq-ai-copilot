import type { AnalyzeResponse } from "./api-types";

export const API_BASE_URL =
  (import.meta.env.VITE_API_BASE_URL as string | undefined) ??
  "http://127.0.0.1:8000";

export async function analyzeLead(email: string): Promise<AnalyzeResponse> {
  let res: Response;
  try {
    res = await fetch(`${API_BASE_URL}/analyze`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });
  } catch (err) {
    throw new Error(
      `Could not reach backend at ${API_BASE_URL}/analyze. Is the FastAPI server running? ${
        err instanceof Error ? err.message : ""
      }`.trim(),
    );
  }

  if (!res.ok) {
    let detail = "";
    try {
      const data = (await res.json()) as { detail?: unknown; error?: unknown };
      detail =
        (typeof data.detail === "string" && data.detail) ||
        (typeof data.error === "string" && data.error) ||
        "";
    } catch {
      try {
        detail = await res.text();
      } catch {
        detail = "";
      }
    }
    throw new Error(detail || `Request failed: ${res.status}`);
  }

  return (await res.json()) as AnalyzeResponse;
}
