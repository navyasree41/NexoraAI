"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowDown,
  ArrowUp,
  FlaskConical,
  Loader2,
  Play,
  TrendingUp,
} from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { AiSummary } from "@/components/shared/ai-summary";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  simulationAreas,
  simulationBudgets,
  simulationPeriods,
  simulationPolicies,
} from "@/data/mock-data";
import type { SimulationInput, SimulationResult } from "@/types";

function ImpactCard({
  label,
  value,
  change,
  index,
}: {
  label: string;
  value: number;
  change: number;
  index: number;
}) {
  const isPositive = change >= 0;
  const Icon = isPositive ? ArrowUp : ArrowDown;
  const color = isPositive ? "text-google-green" : "text-google-red";

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      whileHover={{ scale: 1.03 }}
    >
      <Card className="glass-card border-0">
        <CardContent className="p-5">
          <p className="text-sm text-muted-foreground">{label}</p>
          <div className="mt-2 flex items-end justify-between">
            <span className="text-2xl font-bold">{Math.round(value)}</span>
            <div className={`flex items-center gap-1 text-sm font-medium ${color}`}>
              <Icon className="h-4 w-4" />
              {isPositive ? "+" : ""}
              {change.toFixed(1)}%
            </div>
          </div>
          <Progress value={value} className="mt-3 h-2" />
        </CardContent>
      </Card>
    </motion.div>
  );
}

export default function ImpactSimulatorPage() {
  const [input, setInput] = useState<SimulationInput>({
    policy: "public-transport",
    budget: "medium",
    area: "citywide",
    timePeriod: "6months",
  });
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<SimulationResult | null>(null);

  const handleSimulate = async () => {
    setLoading(true);
    try {
      const response = await fetch("/api/simulate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(input),
      });
      const data = await response.json();
      setResult(data);
    } catch {
      setResult(null);
    } finally {
      setLoading(false);
    }
  };

  const impactMetrics = result
    ? [
        result.pollution,
        result.traffic,
        result.healthcare,
        result.citizenHappiness,
        result.budgetUsage,
        result.environment,
        result.overallImpact,
      ]
    : [];

  return (
    <div className="space-y-8">
      <PageHeader
        title="Community Impact Simulator"
        subtitle="Predict what happens if a decision is implemented across your community."
      />

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="glass-card border-0 lg:col-span-1">
          <CardHeader>
            <div className="flex items-center gap-2">
              <FlaskConical className="h-5 w-5 text-primary" />
              <CardTitle>Simulation Parameters</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Policy</Label>
              <Select
                value={input.policy}
                onValueChange={(v) => setInput({ ...input, policy: v })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {simulationPolicies.map((p) => (
                    <SelectItem key={p.value} value={p.value}>
                      {p.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Budget</Label>
              <Select
                value={input.budget}
                onValueChange={(v) => setInput({ ...input, budget: v })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {simulationBudgets.map((b) => (
                    <SelectItem key={b.value} value={b.value}>
                      {b.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Area</Label>
              <Select
                value={input.area}
                onValueChange={(v) => setInput({ ...input, area: v })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {simulationAreas.map((a) => (
                    <SelectItem key={a.value} value={a.value}>
                      {a.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Time Period</Label>
              <Select
                value={input.timePeriod}
                onValueChange={(v) => setInput({ ...input, timePeriod: v })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {simulationPeriods.map((p) => (
                    <SelectItem key={p.value} value={p.value}>
                      {p.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <Button onClick={handleSimulate} disabled={loading} className="w-full gap-2">
              {loading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Play className="h-4 w-4" />
              )}
              Run Simulation
            </Button>
          </CardContent>
        </Card>

        <div className="lg:col-span-2">
          <AnimatePresence mode="wait">
            {result ? (
              <motion.div
                key="results"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-6"
              >
                <AiSummary
                  summary={result.summary}
                  confidence={result.confidence}
                  title="Simulation Summary"
                />

                <div className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-primary" />
                  <h3 className="text-lg font-semibold">Impact Metrics</h3>
                  <Badge variant="secondary">{result.confidence}% Confidence</Badge>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                  {impactMetrics.map((metric, index) => (
                    <ImpactCard
                      key={metric.label}
                      label={metric.label}
                      value={metric.value}
                      change={metric.change}
                      index={index}
                    />
                  ))}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex h-full min-h-[400px] items-center justify-center rounded-3xl border-2 border-dashed border-muted"
              >
                <div className="text-center">
                  <FlaskConical className="mx-auto h-12 w-12 text-muted-foreground/50" />
                  <p className="mt-4 text-lg font-medium">Configure & Run Simulation</p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Select parameters and click Run Simulation to predict community impact.
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
