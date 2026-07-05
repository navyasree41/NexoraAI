/**
 * Cloud Run Service Layer
 * Communicates with NexoraAI backend deployed on Google Cloud Run
 *
 * TODO: Configure environment variables:
 * - CLOUD_RUN_API_URL (e.g., https://nexora-api-xxxxx.run.app)
 * - CLOUD_RUN_AUTH_TOKEN (optional, for authenticated endpoints)
 *
 * The frontend should NEVER call Vertex AI directly.
 * All AI operations go through Cloud Run REST endpoints.
 */

import type {
  AIAnalysisResponse,
  ChatMessage,
  DecisionRecommendation,
  SimulationInput,
  SimulationResult,
} from "@/types";

export interface CloudRunConfig {
  baseUrl: string;
  authToken?: string;
}

export function getCloudRunConfig(): CloudRunConfig {
  return {
    baseUrl: process.env.CLOUD_RUN_API_URL ?? process.env.NEXT_PUBLIC_API_URL ?? "",
    authToken: process.env.CLOUD_RUN_AUTH_TOKEN,
  };
}

async function cloudRunFetch<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const config = getCloudRunConfig();

  // TODO: When Cloud Run is deployed, use external API URL
  // For MVP, fall back to local Next.js API routes
  const baseUrl = config.baseUrl || (typeof window !== "undefined" ? "" : "http://localhost:3000");
  const url = `${baseUrl}${endpoint}`;

  const headers: HeadersInit = {
    "Content-Type": "application/json",
    ...(config.authToken ? { Authorization: `Bearer ${config.authToken}` } : {}),
    ...options.headers,
  };

  const response = await fetch(url, { ...options, headers });

  if (!response.ok) {
    throw new Error(`Cloud Run API error: ${response.status} ${response.statusText}`);
  }

  return response.json() as Promise<T>;
}

export async function analyzeCommunityViaCloudRun(
  communityId: string
): Promise<AIAnalysisResponse> {
  return cloudRunFetch<AIAnalysisResponse>("/api/analyze", {
    method: "POST",
    body: JSON.stringify({ communityId }),
  });
}

export async function getRecommendationViaCloudRun(
  optionAId: string,
  optionBId: string
): Promise<DecisionRecommendation> {
  return cloudRunFetch<DecisionRecommendation>("/api/recommend", {
    method: "POST",
    body: JSON.stringify({ optionAId, optionBId }),
  });
}

export async function simulateImpactViaCloudRun(
  input: SimulationInput
): Promise<SimulationResult> {
  return cloudRunFetch<SimulationResult>("/api/simulate", {
    method: "POST",
    body: JSON.stringify(input),
  });
}

export async function generateReportViaCloudRun(
  communityId: string
): Promise<{
  summary: string;
  keyFindings: string[];
  recommendations: string[];
  risks: string[];
  impactAnalysis: string;
  nextSteps: string[];
  confidence: number;
}> {
  return cloudRunFetch("/api/report", {
    method: "POST",
    body: JSON.stringify({ communityId }),
  });
}

export async function chatWithAdvisorViaCloudRun(
  message: string,
  history: ChatMessage[] = []
): Promise<ChatMessage> {
  return cloudRunFetch<ChatMessage>("/api/advisor", {
    method: "POST",
    body: JSON.stringify({ message, history }),
  });
}

export async function checkCloudRunHealth(): Promise<{ status: string; timestamp: string }> {
  // TODO: Implement /health endpoint on Cloud Run service
  try {
    return await cloudRunFetch<{ status: string; timestamp: string }>("/api/health");
  } catch {
    return { status: "unavailable", timestamp: new Date().toISOString() };
  }
}
