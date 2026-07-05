"use client";

import { motion } from "framer-motion";
import { Brain, Sparkles } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";

interface AiSummaryProps {
  summary: string;
  confidence?: number;
  title?: string;
  className?: string;
}

export function AiSummary({
  summary,
  confidence,
  title = "AI Summary",
  className,
}: AiSummaryProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Card className={`glass-card border-0 bg-gradient-to-br from-primary/5 to-secondary/5 ${className ?? ""}`}>
        <CardHeader className="pb-3">
          <div className="flex items-center gap-2">
            <div className="rounded-xl bg-primary/10 p-2">
              <Brain className="h-5 w-5 text-primary" />
            </div>
            <CardTitle className="text-base font-semibold">{title}</CardTitle>
            {confidence !== undefined && (
              <Badge variant="secondary" className="ml-auto">
                <Sparkles className="mr-1 h-3 w-3" />
                {confidence}% confidence
              </Badge>
            )}
          </div>
        </CardHeader>
        <CardContent className="pt-0">
          <p className="text-sm leading-relaxed text-muted-foreground">{summary}</p>
          {confidence !== undefined && (
            <div className="mt-4">
              <div className="mb-1 flex justify-between text-xs">
                <span className="text-muted-foreground">AI Confidence</span>
                <span className="font-medium">{confidence}%</span>
              </div>
              <Progress value={confidence} className="h-1.5" />
            </div>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}
