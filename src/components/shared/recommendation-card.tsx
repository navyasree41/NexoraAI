"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { getRiskBg } from "@/lib/utils";
import type { Priority } from "@/types";

interface RecommendationCardProps {
  priority: Priority;
  index?: number;
}

export function RecommendationCard({ priority, index = 0 }: RecommendationCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      whileHover={{ scale: 1.01 }}
    >
      <Card className="glass-card border-0">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-base font-semibold">{priority.title}</CardTitle>
            <Badge className={getRiskBg(priority.severity)} variant="outline">
              {priority.severity.charAt(0).toUpperCase() + priority.severity.slice(1)}
            </Badge>
          </div>
          <p className="text-xs text-muted-foreground">{priority.category}</p>
        </CardHeader>
        <CardContent className="pt-0">
          <div className="rounded-xl bg-muted/50 p-3">
            <p className="text-xs font-medium text-muted-foreground">Recommendation</p>
            <p className="mt-1 text-sm font-medium">{priority.recommendation}</p>
          </div>
          <div className="mt-3 flex items-center justify-between text-xs">
            <span className="text-muted-foreground">Expected Benefit</span>
            <Badge
              variant={
                priority.expectedBenefit === "high"
                  ? "success"
                  : priority.expectedBenefit === "medium"
                    ? "warning"
                    : "secondary"
              }
            >
              {priority.expectedBenefit.charAt(0).toUpperCase() + priority.expectedBenefit.slice(1)}
            </Badge>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
