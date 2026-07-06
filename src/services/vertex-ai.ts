/**
 * Vertex AI Service Layer
 * Integrates with Google Cloud Vertex AI (Gemini 2.5 Flash)
 *
 * TODO: Configure environment variables:
 * - GOOGLE_CLOUD_PROJECT
 * - GOOGLE_CLOUD_LOCATION (e.g., us-central1)
 * - VERTEX_AI_MODEL (default: gemini-2.5-flash)
 */
import { getCommunity } from "@/services/firestore";
import { model } from "@/lib/gemini";
import type {
  AIAnalysisResponse,
  ChatMessage,
  DecisionRecommendation,
  SimulationInput,
  SimulationResult,
} from "@/types";
import { policyOptions } from "@/data/mock-data";

const SYSTEM_PROMPT = `You are an AI Decision Intelligence Assistant.
Your role is to help community leaders make better decisions.
Analyze the provided structured community data.
Identify risks. Compare policy options. Recommend the best action.
Explain your reasoning.
Provide: Summary, Risks, Recommendation, Trade-offs, Confidence, Expected Community Impact.
Responses must be concise, professional, and evidence-based.
Never hallucinate. Always explain reasoning. Always provide confidence.`;


export interface VertexAIConfig {
  projectId: string;
  location: string;
  model: string;
}

export function getVertexAIConfig(): VertexAIConfig {
  return {
    projectId: process.env.GOOGLE_CLOUD_PROJECT ?? "",
    location: process.env.GOOGLE_CLOUD_LOCATION ?? "us-central1",
    model: process.env.VERTEX_AI_MODEL ?? "gemini-2.5-flash",
  };
}

export async function analyzeCommunity(
  communityId: string
): Promise<AIAnalysisResponse> {
  const community = await getCommunity(communityId);

if (!community) {
  throw new Error("Community not found");
}

  const prompt = `
${SYSTEM_PROMPT}

Community Data

Community Name: ${community.communityName}
Health Score: ${community.healthScore}

Return ONLY valid JSON in this format:

{
  "summary":"",
  "risks":["","",""],
  "recommendation":"",
  "tradeoffs":["","",""],
  "confidence":90,
  "expectedImpact":"",
  "priorities":[]
}
`;

  console.log("Calling Gemini...");

  const result = await model.generateContent(prompt);

  console.log("Gemini call completed");

  let text = result.response.text();

  console.log("Gemini Response:");
  console.log(text);

  text = text.replace(/```json/g, "").replace(/```/g, "").trim();

  return JSON.parse(text);
}
export async function generateDecisionRecommendation(
  optionAId: string,
  optionBId: string
): Promise<DecisionRecommendation> {
  const optionA =
  policyOptions.find((p) => p.id === optionAId) ?? policyOptions[0];

const optionB =
  policyOptions.find((p) => p.id === optionBId) ?? policyOptions[1];

const prompt = `
${SYSTEM_PROMPT}

You are comparing two city policies.

Policy A
Title: ${optionA.title}

Description:
${optionA.description}

Metrics:
${JSON.stringify(optionA.metrics, null, 2)}

----------------------------------

Policy B
Title: ${optionB.title}

Description:
${optionB.description}

Metrics:
${JSON.stringify(optionB.metrics, null, 2)}

Return ONLY JSON.

{
"winner":"",
"winnerId":"",
"reason":"",
"confidence":90,
"tradeoffs":["","",""],
"explainability":""
}
`;

console.log("Generating AI Recommendation...");

const result = await model.generateContent(prompt);

let text = result.response.text();

text = text.replace(/```json/g, "").replace(/```/g, "").trim();

const ai = JSON.parse(text);

return {
  ...ai,
  winnerId:
    ai.winner === optionA.title
      ? optionA.id
      : optionB.id,
};
}

export async function runImpactSimulation(
  input: SimulationInput
): Promise<SimulationResult> {

  const community = await getCommunity("community-1");

if (!community) {
  throw new Error("Community not found");
}

  const prompt = `
${SYSTEM_PROMPT}

You are an AI community planning simulator.

Current Community

Name: ${community.communityName}

Health Score: ${community.healthScore}

Traffic: ${community.traffic}

Air Quality: ${community.airQuality}

Healthcare: ${community.healthcare}

Utilities: ${community.utilities}

Citizen Complaints: ${community.complaints}

Simulation Inputs

Policy:
${input.policy}

Budget:
${input.budget}

Area:
${input.area}

Duration:
${input.timePeriod}

Predict the impact.

Return ONLY valid JSON.

{
  "pollution":{"value":0,"change":0,"label":"Pollution Index"},
  "traffic":{"value":0,"change":0,"label":"Traffic Flow"},
  "healthcare":{"value":0,"change":0,"label":"Healthcare Access"},
  "citizenHappiness":{"value":0,"change":0,"label":"Citizen Satisfaction"},
  "budgetUsage":{"value":0,"change":0,"label":"Budget Utilization"},
  "environment":{"value":0,"change":0,"label":"Environmental Score"},
  "overallImpact":{"value":0,"change":0,"label":"Overall Impact"},
  "summary":"",
  "confidence":90
}
`;

  console.log("Running AI Simulation...");

  const result = await model.generateContent(prompt);

  let text = result.response.text();

  console.log(text);

  text = text
    .replace(/```json/g, "")
    .replace(/```/g, "")
    .trim();

  return JSON.parse(text);
}

export async function generateAdvisorResponse(
  message: string,
  history: ChatMessage[] = []
): Promise<ChatMessage> {

  const community = await getCommunity("community-1");

if (!community) {
  throw new Error("Community not found");
}

  const prompt = `
${SYSTEM_PROMPT}

You are NexoraAI.

Current Community Data

Community Name:
${community.communityName}

Health Score:
${community.healthScore}

Traffic:
${community.traffic}

Air Quality:
${community.airQuality}

Healthcare:
${community.healthcare}

Utilities:
${community.utilities}

Citizen Complaints:
${community.complaints}

Conversation History:

${history
  .map((m) => `${m.role}: ${m.content}`)
  .join("\n")}

User Question:

${message}

Answer like an expert city policy advisor.

Keep the answer under 200 words.

Mention community metrics whenever useful.

Do not use markdown headings.

Return only plain text.
`;

  console.log("Generating Advisor Response...");

  const result = await model.generateContent(prompt);

  const text = result.response.text().trim();

  return {
    id: `msg-${Date.now()}`,
    role: "assistant",
    content: text,
    timestamp: new Date().toISOString(),
    confidence: 95,
    sources: ["Gemini AI"],
  };
}

export async function generateReport(communityId: string): Promise<{
  summary: string;
  keyFindings: string[];
  recommendations: string[];
  risks: string[];
  impactAnalysis: string;
  nextSteps: string[];
  confidence: number;
}> {
  const config = getVertexAIConfig();

  // TODO: Call Vertex AI with full community context for report generation
  void config;

  const analysis = await analyzeCommunity(communityId);

  return {
    summary: analysis.summary,
    keyFindings: [
      "Community health score stable at 84/100",
      "Air quality declining in school zones (-5.1%)",
      "Traffic congestion up 18% during peak hours",
      "Utilities performance exceeds benchmarks (88/100)",
    ],
    recommendations: [
      analysis.recommendation,
      "Deploy temporary healthcare clinic in high-demand area",
      "Increase waste collection frequency in Zone B",
    ],
    risks: analysis.risks,
    impactAnalysis: analysis.expectedImpact,
    nextSteps: [
      "Present recommendations to city council",
      "Allocate Q3 budget for transport expansion",
      "Schedule 30-day progress review",
    ],
    confidence: analysis.confidence,
  };
}
