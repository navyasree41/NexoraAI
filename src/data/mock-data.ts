import type {
  AIReport,
  Alert,
  Community,
  KpiMetric,
  PolicyOption,
  Priority,
  RiskDataPoint,
  SectorData,
  TrendDataPoint,
} from "@/types";

export const communities: Community[] = [
  {
    id: "metro-central",
    communityName: "Metro Central District",
    healthScore: 84,
    airQuality: 72,
    traffic: 68,
    healthcare: 81,
    utilities: 88,
    complaints: 142,
    lastUpdated: "2026-07-05T08:00:00Z",
  },
  {
    id: "riverside",
    communityName: "Riverside Community",
    healthScore: 78,
    airQuality: 65,
    traffic: 74,
    healthcare: 76,
    utilities: 82,
    complaints: 198,
    lastUpdated: "2026-07-05T08:00:00Z",
  },
  {
    id: "north-campus",
    communityName: "North Campus Area",
    healthScore: 91,
    airQuality: 85,
    traffic: 79,
    healthcare: 89,
    utilities: 92,
    complaints: 67,
    lastUpdated: "2026-07-05T08:00:00Z",
  },
];

export const kpiMetrics: KpiMetric[] = [
  {
    id: "community-score",
    label: "Community Score",
    value: 84,
    change: 3.2,
    trend: "up",
    icon: "Activity",
  },
  {
    id: "citizen-satisfaction",
    label: "Citizen Satisfaction",
    value: 78,
    unit: "%",
    change: -1.4,
    trend: "down",
    icon: "Heart",
  },
  {
    id: "air-quality",
    label: "Air Quality",
    value: 72,
    change: -5.1,
    trend: "down",
    icon: "Wind",
  },
  {
    id: "healthcare-index",
    label: "Healthcare Index",
    value: 81,
    change: 2.8,
    trend: "up",
    icon: "Stethoscope",
  },
  {
    id: "mobility-score",
    label: "Mobility Score",
    value: 68,
    change: -3.6,
    trend: "down",
    icon: "Bus",
  },
  {
    id: "utilities-score",
    label: "Utilities Score",
    value: 88,
    change: 1.2,
    trend: "up",
    icon: "Zap",
  },
];

export const trendData: TrendDataPoint[] = [
  { month: "Jan", health: 76, satisfaction: 72, airQuality: 78, mobility: 70 },
  { month: "Feb", health: 78, satisfaction: 74, airQuality: 76, mobility: 69 },
  { month: "Mar", health: 79, satisfaction: 75, airQuality: 74, mobility: 68 },
  { month: "Apr", health: 81, satisfaction: 77, airQuality: 73, mobility: 67 },
  { month: "May", health: 82, satisfaction: 79, airQuality: 72, mobility: 68 },
  { month: "Jun", health: 83, satisfaction: 78, airQuality: 71, mobility: 67 },
  { month: "Jul", health: 84, satisfaction: 78, airQuality: 72, mobility: 68 },
];

export const riskData: RiskDataPoint[] = [
  { week: "W1", risk: 32, threshold: 50 },
  { week: "W2", risk: 38, threshold: 50 },
  { week: "W3", risk: 45, threshold: 50 },
  { week: "W4", risk: 42, threshold: 50 },
  { week: "W5", risk: 48, threshold: 50 },
  { week: "W6", risk: 44, threshold: 50 },
  { week: "W7", risk: 41, threshold: 50 },
  { week: "W8", risk: 39, threshold: 50 },
];

export const sectorData: SectorData[] = [
  { sector: "Healthcare", score: 81, fullMark: 100 },
  { sector: "Transport", score: 68, fullMark: 100 },
  { sector: "Environment", score: 72, fullMark: 100 },
  { sector: "Utilities", score: 88, fullMark: 100 },
  { sector: "Safety", score: 85, fullMark: 100 },
  { sector: "Services", score: 79, fullMark: 100 },
];

export const priorities: Priority[] = [
  {
    id: "p1",
    title: "Air Pollution",
    severity: "high",
    recommendation: "Increase Bus Services",
    expectedBenefit: "high",
    category: "Environment",
  },
  {
    id: "p2",
    title: "Healthcare Load",
    severity: "medium",
    recommendation: "Open Temporary Clinic",
    expectedBenefit: "medium",
    category: "Healthcare",
  },
  {
    id: "p3",
    title: "Waste Complaints",
    severity: "high",
    recommendation: "Increase Collection Frequency",
    expectedBenefit: "high",
    category: "Utilities",
  },
];

export const alerts: Alert[] = [
  {
    id: "a1",
    title: "Air Quality Alert",
    message: "PM2.5 levels exceeded safe threshold near schools.",
    severity: "high",
    timestamp: "2026-07-05T06:30:00Z",
    category: "Environment",
  },
  {
    id: "a2",
    title: "Traffic Congestion",
    message: "Peak hour congestion increased 18% this week.",
    severity: "medium",
    timestamp: "2026-07-05T07:15:00Z",
    category: "Transport",
  },
  {
    id: "a3",
    title: "Healthcare Capacity",
    message: "Emergency wait times averaging 45 minutes.",
    severity: "medium",
    timestamp: "2026-07-04T22:00:00Z",
    category: "Healthcare",
  },
];

export const policyOptions: PolicyOption[] = [
  {
    id: "transport",
    title: "Increase Public Transport",
    description: "Add 12 new bus routes and increase frequency by 30%.",
    metrics: {
      budget: 72,
      healthcare: 65,
      accessibility: 92,
      environment: 85,
      citizenSatisfaction: 78,
      traffic: 88,
      water: 60,
      utilities: 55,
      overallScore: 82,
    },
  },
  {
    id: "waste",
    title: "Increase Waste Collection",
    description: "Double collection frequency in high-complaint zones.",
    metrics: {
      budget: 58,
      healthcare: 70,
      accessibility: 62,
      environment: 78,
      citizenSatisfaction: 85,
      traffic: 45,
      water: 72,
      utilities: 90,
      overallScore: 76,
    },
  },
];

export const simulationPolicies = [
  { value: "public-transport", label: "Expand Public Transport" },
  { value: "green-spaces", label: "Create Green Spaces" },
  { value: "healthcare-clinic", label: "Temporary Healthcare Clinic" },
  { value: "waste-management", label: "Enhanced Waste Management" },
  { value: "smart-traffic", label: "Smart Traffic Management" },
];

export const simulationBudgets = [
  { value: "low", label: "Low ($500K)" },
  { value: "medium", label: "Medium ($1.5M)" },
  { value: "high", label: "High ($3M)" },
];

export const simulationAreas = [
  { value: "downtown", label: "Downtown Core" },
  { value: "residential", label: "Residential Zones" },
  { value: "industrial", label: "Industrial Area" },
  { value: "campus", label: "University Campus" },
  { value: "citywide", label: "Citywide" },
];

export const simulationPeriods = [
  { value: "3months", label: "3 Months" },
  { value: "6months", label: "6 Months" },
  { value: "1year", label: "1 Year" },
  { value: "2years", label: "2 Years" },
];

export const advisorPrompts = [
  "Explain today's priorities",
  "What should we do first?",
  "Compare these two policies.",
  "Generate action plan.",
  "What will happen if pollution increases?",
  "Explain the latest recommendation.",
];

export const aiReports: AIReport[] = [
  {
    id: "r1",
    title: "Weekly Community Health Report",
    createdAt: "2026-07-04T10:00:00Z",
    communityId: "metro-central",
    summary:
      "Community health remains stable at 84/100 with emerging air quality concerns near educational zones. Public transport expansion is the highest-impact intervention.",
    keyFindings: [
      "Traffic congestion increased 18% during peak hours",
      "Air quality declined 5.1% near schools",
      "Healthcare wait times remain above target",
      "Utilities performance exceeds benchmarks",
    ],
    recommendations: [
      "Increase bus services on routes 12, 18, and 24",
      "Deploy temporary air quality monitoring near schools",
      "Open pop-up clinic in North District",
    ],
    risks: [
      "Continued air quality decline may affect vulnerable populations",
      "Budget constraints may limit simultaneous interventions",
    ],
    impactAnalysis:
      "Public transport expansion projected to reduce traffic 15% and improve air quality 8% within 6 months.",
    nextSteps: [
      "Approve transport budget allocation",
      "Begin stakeholder consultation",
      "Schedule 30-day progress review",
    ],
    confidence: 87,
    chartData: trendData,
  },
  {
    id: "r2",
    title: "Policy Comparison Analysis",
    createdAt: "2026-07-01T14:30:00Z",
    communityId: "metro-central",
    summary:
      "Comparative analysis of public transport vs waste collection policies shows transport delivers higher overall community impact.",
    keyFindings: [
      "Transport policy scores 82/100 overall vs 76/100 for waste",
      "Accessibility gains are significantly higher with transport",
      "Waste policy offers better citizen satisfaction in short term",
    ],
    recommendations: [
      "Prioritize public transport expansion",
      "Implement waste improvements in parallel where budget allows",
    ],
    risks: ["Implementation timeline may extend beyond fiscal year"],
    impactAnalysis:
      "Combined approach yields optimal outcomes but requires phased budget allocation.",
    nextSteps: ["Present findings to city council", "Draft implementation roadmap"],
    confidence: 91,
    chartData: trendData.slice(0, 5),
  },
  {
    id: "r3",
    title: "Environmental Impact Assessment",
    createdAt: "2026-06-28T09:00:00Z",
    communityId: "riverside",
    summary:
      "Environmental indicators show moderate decline requiring targeted green infrastructure investment.",
    keyFindings: [
      "Green space coverage below recommended 15% threshold",
      "Heat island effect increasing in commercial zones",
    ],
    recommendations: [
      "Plant 500 trees in high-traffic corridors",
      "Install green roofs on municipal buildings",
    ],
    risks: ["Seasonal planting windows may delay implementation"],
    impactAnalysis: "Green infrastructure could reduce local temperatures by 2-3°C.",
    nextSteps: ["Secure environmental grants", "Partner with local NGOs"],
    confidence: 84,
    chartData: trendData.slice(2),
  },
];

export const metricLabels: Record<keyof PolicyOption["metrics"], string> = {
  budget: "Budget Utilization",
  healthcare: "Healthcare Impact",
  accessibility: "Accessibility",
  environment: "Environmental Impact",
  citizenSatisfaction: "Citizen Satisfaction",
  traffic: "Traffic Impact",
  water: "Water Quality",
  utilities: "Utilities",
  overallScore: "Overall Score",
};
