"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Brain, Loader2, Scale, Trophy } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { MetricCard } from "@/components/shared/metric-card";
import { AiSummary } from "@/components/shared/ai-summary";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { metricLabels, policyOptions } from "@/data/mock-data";
import type { DecisionRecommendation, PolicyOption } from "@/types";

function PolicyPanel({
  policy,
  label,
  isWinner,
}: {
  policy: PolicyOption;
  label: string;
  isWinner?: boolean;
}) {
  const metrics = Object.entries(policy.metrics).filter(([key]) => key !== "overallScore");

  return (
    <Card className={`glass-card border-0 ${isWinner ? "ring-2 ring-primary" : ""}`}>
      <CardHeader>
        <div className="flex items-center justify-between">
          <Badge variant="outline">{label}</Badge>
          {isWinner && (
            <Badge variant="default">
              <Trophy className="mr-1 h-3 w-3" />
              Winner
            </Badge>
          )}
        </div>
        <CardTitle className="text-lg">{policy.title}</CardTitle>
        <p className="text-sm text-muted-foreground">{policy.description}</p>
      </CardHeader>
      <CardContent className="space-y-3">
        {metrics.map(([key, value]) => (
          <div key={key}>
            <div className="mb-1 flex justify-between text-xs">
              <span className="text-muted-foreground">
                {metricLabels[key as keyof typeof metricLabels]}
              </span>
              <span className="font-medium">{value}/100</span>
            </div>
            <Progress value={value} className="h-1.5" />
          </div>
        ))}
        <div className="mt-4 rounded-xl bg-primary/5 p-3">
          <div className="flex justify-between">
            <span className="text-sm font-medium">Overall Score</span>
            <span className="text-lg font-bold text-primary">{policy.metrics.overallScore}/100</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export default function DecisionCenterPage() {
  const [loading, setLoading] = useState(false);
  const [recommendation, setRecommendation] = useState<DecisionRecommendation | null>(null);

  const optionA = policyOptions[0];
  const optionB = policyOptions[1];

  const handleGenerate = async () => {
    setLoading(true);
    try {
      const response = await fetch("/api/recommend", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ optionAId: optionA.id, optionBId: optionB.id }),
      });
      const data = await response.json();
      setRecommendation(data);
    } catch {
      setRecommendation(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      <PageHeader
        title="Decision Center"
        subtitle="Compare community decisions and get AI-powered recommendations with explainability."
      />

      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-3xl bg-gradient-to-r from-primary/5 to-secondary/5 p-6 lg:p-8"
      >
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-primary/10 p-3">
            <Scale className="h-6 w-6 text-primary" />
          </div>
          <div>
            <h2 className="text-xl font-bold">Compare Community Decisions</h2>
            <p className="text-sm text-muted-foreground">
              Analyze trade-offs across budget, healthcare, accessibility, and more.
            </p>
          </div>
        </div>
      </motion.section>

      <div className="grid gap-6 lg:grid-cols-2">
        <PolicyPanel
          policy={optionA}
          label="Decision A"
          isWinner={recommendation?.winnerId === optionA.id}
        />
        <PolicyPanel
          policy={optionB}
          label="Decision B"
          isWinner={recommendation?.winnerId === optionB.id}
        />
      </div>

      <div className="flex justify-center">
        <Button size="lg" onClick={handleGenerate} disabled={loading} className="gap-2">
          {loading ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Brain className="h-4 w-4" />
          )}
          Generate AI Recommendation
        </Button>
      </div>

      <AnimatePresence>
        {recommendation && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-6"
          >
            <Card className="glass-card border-0 bg-gradient-to-br from-primary/5 to-background">
              <CardHeader>
                <div className="flex items-center gap-2">
                  <Trophy className="h-5 w-5 text-primary" />
                  <CardTitle>AI Recommendation</CardTitle>
                  <Badge variant="secondary" className="ml-auto">
                    {recommendation.confidence}% Confidence
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Recommended Decision</p>
                  <p className="text-xl font-bold text-primary">{recommendation.winner}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Why?</p>
                  <p className="mt-1 text-sm leading-relaxed">{recommendation.reason}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Explainability</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    {recommendation.explainability}
                  </p>
                </div>
                <div>
                  <p className="mb-2 text-sm font-medium text-muted-foreground">Trade-offs</p>
                  <ul className="space-y-2">
                    {recommendation.tradeoffs.map((tradeoff, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-google-yellow" />
                        {tradeoff}
                      </li>
                    ))}
                  </ul>
                </div>
                <Progress value={recommendation.confidence} className="h-2" />
              </CardContent>
            </Card>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {Object.entries(optionA.metrics)
                .slice(0, 4)
                .map(([key, valueA], index) => {
                  const valueB = optionB.metrics[key as keyof typeof optionB.metrics];
                  const winner = valueA >= valueB ? optionA.title : optionB.title;
                  return (
                    <MetricCard
                      key={key}
                      label={metricLabels[key as keyof typeof metricLabels]}
                      value={Math.max(valueA, valueB)}
                      change={valueA - valueB}
                      index={index}
                    />
                  );
                })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
