"use client";

import { motion } from "framer-motion";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface HeroStatProps {
  label: string;
  value: string | number;
  sublabel?: string;
  badge?: string;
  badgeVariant?: "default" | "success" | "warning" | "destructive";
  delay?: number;
}

export function HeroStat({
  label,
  value,
  sublabel,
  badge,
  badgeVariant = "default",
  delay = 0,
}: HeroStatProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      className="rounded-2xl bg-white/60 p-4 backdrop-blur-sm dark:bg-slate-900/60"
    >
      <p className="text-xs font-medium text-muted-foreground">{label}</p>
      <p className="mt-1 text-2xl font-bold tracking-tight">{value}</p>
      {sublabel && <p className="mt-0.5 text-xs text-muted-foreground">{sublabel}</p>}
      {badge && (
        <Badge variant={badgeVariant} className="mt-2">
          {badge}
        </Badge>
      )}
    </motion.div>
  );
}

interface ScoreRingProps {
  score: number;
  label: string;
  size?: "sm" | "lg";
}

export function ScoreRing({ score, label, size = "lg" }: ScoreRingProps) {
  const dimensions = size === "lg" ? "h-32 w-32" : "h-20 w-20";
  const textSize = size === "lg" ? "text-3xl" : "text-xl";

  return (
    <div className="flex flex-col items-center">
      <div
        className={cn(
          "relative flex items-center justify-center rounded-full border-4 border-primary/20",
          dimensions
        )}
      >
        <div className="absolute inset-0 rounded-full border-4 border-primary border-t-transparent rotate-[-45deg]" />
        <div className="text-center">
          <span className={cn("font-bold text-primary", textSize)}>{score}</span>
          <span className="text-xs text-muted-foreground">/100</span>
        </div>
      </div>
      <p className="mt-2 text-sm font-medium text-muted-foreground">{label}</p>
    </div>
  );
}

interface ConfidenceBarProps {
  value: number;
  label?: string;
}

export function ConfidenceBar({ value, label = "AI Confidence" }: ConfidenceBarProps) {
  return (
    <div className="space-y-2">
      <div className="flex justify-between text-sm">
        <span className="text-muted-foreground">{label}</span>
        <span className="font-semibold text-primary">{value}%</span>
      </div>
      <Progress value={value} className="h-2" />
    </div>
  );
}
