export type RiskLevel = "low" | "medium" | "high";

export interface Community {
  id: string;
  communityName: string;
  healthScore: number;
  airQuality: number;
  traffic: number;
  healthcare: number;
  utilities: number;
  complaints: number;
  lastUpdated: string;
}

export interface KpiMetric {
  id: string;
  label: string;
  value: number;
  unit?: string;
  change: number;
  trend: "up" | "down" | "stable";
  icon: string;
}

export interface Priority {
  id: string;
  title: string;
  severity: RiskLevel;
  recommendation: string;
  expectedBenefit: "low" | "medium" | "high";
  category: string;
}

export interface Alert {
  id: string;
  title: string;
  message: string;
  severity: RiskLevel;
  timestamp: string;
  category: string;
}

export interface TrendDataPoint {
  month: string;
  health: number;
  satisfaction: number;
  airQuality: number;
  mobility: number;
}

export interface RiskDataPoint {
  week: string;
  risk: number;
  threshold: number;
}

export interface SectorData {
  sector: string;
  score: number;
  fullMark: number;
}

export interface PolicyOption {
  id: string;
  title: string;
  description: string;
  metrics: PolicyMetrics;
}

export interface PolicyMetrics {
  budget: number;
  healthcare: number;
  accessibility: number;
  environment: number;
  citizenSatisfaction: number;
  traffic: number;
  water: number;
  utilities: number;
  overallScore: number;
}

export interface DecisionRecommendation {
  winner: string;
  winnerId: string;
  reason: string;
  confidence: number;
  tradeoffs: string[];
  explainability: string;
}

export interface SimulationInput {
  policy: string;
  budget: string;
  area: string;
  timePeriod: string;
}

export interface SimulationResult {
  pollution: { value: number; change: number; label: string };
  traffic: { value: number; change: number; label: string };
  healthcare: { value: number; change: number; label: string };
  citizenHappiness: { value: number; change: number; label: string };
  budgetUsage: { value: number; change: number; label: string };
  environment: { value: number; change: number; label: string };
  overallImpact: { value: number; change: number; label: string };
  summary: string;
  confidence: number;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
  confidence?: number;
  sources?: string[];
}

export interface AIReport {
  id: string;
  title: string;
  createdAt: string;
  communityId: string;
  summary: string;
  keyFindings: string[];
  recommendations: string[];
  risks: string[];
  impactAnalysis: string;
  nextSteps: string[];
  confidence: number;
  chartData: TrendDataPoint[];
}

export interface AIAnalysisResponse {
  summary: string;
  risks: string[];
  recommendation: string;
  tradeoffs: string[];
  confidence: number;
  expectedImpact: string;
  priorities: Priority[];
}

export interface CommunitySummary {
  nexoraScore: number;
  communityStatus: "Healthy" | "At Risk" | "Critical";
  aiConfidence: number;
  todayPriority: string;
  expectedBenefit: "low" | "medium" | "high";
  riskLevel: RiskLevel;
}

export interface Decision {
  title: string;
  description: string;
  budget: number;
  impact: Record<string, number>;
  confidence: number;
  recommendation: string;
  createdAt: string;
}

export interface SimulationRecord {
  policy: string;
  duration: string;
  estimatedImpact: Record<string, number>;
  healthcareImpact: number;
  pollutionImpact: number;
  citizenSatisfaction: number;
  budgetImpact: number;
}
