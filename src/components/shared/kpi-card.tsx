"use client";

import { motion } from "framer-motion";
import {
  Activity,
  ArrowDown,
  ArrowUp,
  Bus,
  Heart,
  Minus,
  Stethoscope,
  Wind,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { KpiMetric } from "@/types";

const iconMap: Record<string, LucideIcon> = {
  Activity,
  Heart,
  Wind,
  Stethoscope,
  Bus,
  Zap,
};

interface KpiCardProps {
  metric: KpiMetric;
  index?: number;
}

export function KpiCard({ metric, index = 0 }: KpiCardProps) {
  const Icon = iconMap[metric.icon] ?? Activity;
  const TrendIcon =
    metric.trend === "up" ? ArrowUp : metric.trend === "down" ? ArrowDown : Minus;
  const trendColor =
    metric.trend === "up"
      ? "text-google-green"
      : metric.trend === "down"
        ? "text-google-red"
        : "text-muted-foreground";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      whileHover={{ scale: 1.02 }}
    >
      <Card className="glass-card border-0">
        <CardContent className="p-5">
          <div className="flex items-start justify-between">
            <div className="rounded-xl bg-primary/10 p-2.5">
              <Icon className="h-5 w-5 text-primary" />
            </div>
            <div className={cn("flex items-center gap-1 text-xs font-medium", trendColor)}>
              <TrendIcon className="h-3 w-3" />
              {Math.abs(metric.change)}%
            </div>
          </div>
          <div className="mt-4">
            <p className="text-sm text-muted-foreground">{metric.label}</p>
            <p className="mt-1 text-2xl font-bold tracking-tight">
              {metric.value}
              {metric.unit && (
                <span className="text-lg font-normal text-muted-foreground">{metric.unit}</span>
              )}
            </p>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
