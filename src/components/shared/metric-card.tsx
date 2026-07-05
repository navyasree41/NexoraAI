"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

interface MetricCardProps {
  label: string;
  value: number;
  maxValue?: number;
  change?: number;
  index?: number;
  color?: string;
}

export function MetricCard({
  label,
  value,
  maxValue = 100,
  change,
  index = 0,
  color = "bg-primary",
}: MetricCardProps) {
  const percentage = (value / maxValue) * 100;
  const changeColor =
    change === undefined
      ? ""
      : change >= 0
        ? "text-google-green"
        : "text-google-red";

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      whileHover={{ scale: 1.02 }}
    >
      <Card className="glass-card border-0">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">{label}</CardTitle>
        </CardHeader>
        <CardContent className="pt-0">
          <div className="flex items-end justify-between">
            <span className="text-2xl font-bold">{value}</span>
            {change !== undefined && (
              <span className={`text-sm font-medium ${changeColor}`}>
                {change >= 0 ? "+" : ""}
                {change.toFixed(1)}%
              </span>
            )}
          </div>
          <Progress value={percentage} className={`mt-3 h-2 ${color}`} />
        </CardContent>
      </Card>
    </motion.div>
  );
}
