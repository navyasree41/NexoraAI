"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { getCommunity } from "@/services/firestore";
import { Sparkles } from "lucide-react";
import { KpiCard } from "@/components/shared/kpi-card";
import { RecommendationCard } from "@/components/shared/recommendation-card";
import { AlertCard } from "@/components/shared/alert-card";
import { AiSummary } from "@/components/shared/ai-summary";
import { HeroStat, ScoreRing, ConfidenceBar } from "@/components/shared/hero-stats";
import {
  CommunityTrendsChart,
  RiskAnalysisChart,
  SectorComparisonChart,
} from "@/components/charts/community-charts";
import { Badge } from "@/components/ui/badge";
import { getGreeting } from "@/lib/utils";
import { useApp } from "@/components/providers/app-provider";
import {
  alerts,
  kpiMetrics,
  priorities,
  riskData,
  sectorData,
  trendData,
} from "@/data/mock-data";

export default function DashboardPage() {
  const { selectedCommunityId } = useApp();

const [community, setCommunity] = useState<any>(null);
const [aiSummary, setAiSummary] = useState("Analyzing community data...");
const [confidence, setConfidence] = useState(92);

useEffect(() => {
  async function loadCommunity() {
    console.log("Selected Community ID:", selectedCommunityId);

    const data = await getCommunity("community-1");
    console.log("Firestore Data:", data);

    if (data) {
      setCommunity(data);
    }
  }

  loadCommunity();
}, []);

useEffect(() => {
  async function loadAI() {
    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          communityId: selectedCommunityId,
        }),
      });

      const data = await response.json();

      console.log("Frontend received:", data);

      setAiSummary(data.summary);
      setConfidence(data.confidence);
    } catch (err) {
      console.error("Frontend Error:", err);
      setAiSummary("Unable to generate AI insights.");
    }
  }

  loadAI();
}, [selectedCommunityId]);
if (!community) {
  return (
    <div className="p-8 text-center">
      Loading community...
    </div>
  );
}
  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary/10 via-background to-secondary/10 p-6 lg:p-8"
      >
        <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-primary/5 blur-3xl" />
        <div className="relative grid gap-8 lg:grid-cols-[1fr_auto]">
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-bold tracking-tight lg:text-3xl">
                {getGreeting()} 👋
              </h1>
              <Badge variant="secondary" className="hidden sm:flex">
                <Sparkles className="mr-1 h-3 w-3" />
                AI Active
              </Badge>
            </div>
            <p className="mt-2 text-muted-foreground">
              Your AI has analyzed today&apos;s community data for {community.communityName}.
            </p>

            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              <HeroStat
                label="Community Status"
                value="Healthy"
                badge="Stable"
                badgeVariant="success"
                delay={0.1}
              />
              <HeroStat
                label="Today's Priority"
                value="Public Transport"
                sublabel="Expected Benefit: High"
                delay={0.2}
              />
              <HeroStat
                label="Risk Level"
                value="Medium"
                badge="Monitor"
                badgeVariant="warning"
                delay={0.3}
              />
              <HeroStat
                label="Active Alerts"
                value={alerts.length}
                sublabel="Requires attention"
                delay={0.4}
              />
            </div>
          </div>

          <div className="flex flex-col items-center justify-center gap-4 rounded-2xl bg-white/50 p-6 backdrop-blur-sm dark:bg-slate-900/50">
            <ScoreRing score={community.healthScore} label="Nexora Score™" />
            <AiSummary
            summary={aiSummary}
            confidence={confidence}
            />
          </div>
        </div>
      </motion.section>

      {/* KPI Cards */}
      <section>
        <h2 className="mb-4 text-lg font-semibold">Key Metrics</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
          {kpiMetrics.map((metric, index) => (
            <KpiCard key={metric.id} metric={metric} index={index} />
          ))}
        </div>
      </section>

      {/* AI Summary + Charts */}
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-1">
        <AiSummary
        summary={aiSummary}
       confidence={confidence}
       />
        </div>
        <div className="lg:col-span-2">
          <CommunityTrendsChart data={trendData} />
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <RiskAnalysisChart data={riskData} />
        <SectorComparisonChart data={sectorData} />
      </div>

      {/* Priorities & Alerts */}
      <div className="grid gap-6 lg:grid-cols-2">
        <section>
          <h2 className="mb-4 text-lg font-semibold">Today&apos;s Priorities</h2>
          <div className="space-y-4">
            {priorities.map((priority, index) => (
              <RecommendationCard key={priority.id} priority={priority} index={index} />
            ))}
          </div>
        </section>

        <section>
          <h2 className="mb-4 text-lg font-semibold">Recent Alerts</h2>
          <div className="space-y-3">
            {alerts.map((alert, index) => (
              <AlertCard key={alert.id} alert={alert} index={index} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
