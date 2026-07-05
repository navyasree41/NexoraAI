"use client";

import { motion } from "framer-motion";
import { AlertTriangle, Bell, Info } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { getRiskBg } from "@/lib/utils";
import type { Alert } from "@/types";

interface AlertCardProps {
  alert: Alert;
  index?: number;
}

const severityIcons = {
  low: Info,
  medium: Bell,
  high: AlertTriangle,
};

export function AlertCard({ alert, index = 0 }: AlertCardProps) {
  const Icon = severityIcons[alert.severity];

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.08 }}
    >
      <Card className="glass-card border-0">
        <CardContent className="flex items-start gap-3 p-4">
          <div className={`rounded-lg p-2 ${getRiskBg(alert.severity)}`}>
            <Icon className="h-4 w-4" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between gap-2">
              <p className="text-sm font-medium truncate">{alert.title}</p>
              <Badge variant="outline" className="shrink-0 text-[10px]">
                {alert.category}
              </Badge>
            </div>
            <p className="mt-1 text-xs text-muted-foreground line-clamp-2">{alert.message}</p>
            <p className="mt-2 text-[10px] text-muted-foreground">
            {new Date(alert.timestamp).toLocaleDateString("en-US", {
            year: "numeric",
            month: "short",
            day: "numeric",
            })}
            {" • "}
            {new Date(alert.timestamp).toLocaleTimeString("en-US", {
             hour: "2-digit",
             minute: "2-digit",
            })}
            </p>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
