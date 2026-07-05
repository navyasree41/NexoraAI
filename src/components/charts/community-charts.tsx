"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  PolarAngleAxis,
  PolarGrid,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { RiskDataPoint, SectorData, TrendDataPoint } from "@/types";

interface ChartCardProps {
  title: string;
  children: React.ReactNode;
  className?: string;
}

export function ChartCard({ title, children, className }: ChartCardProps) {
  return (
    <Card className={`glass-card border-0 ${className ?? ""}`}>
      <CardHeader className="pb-2">
        <CardTitle className="text-base font-semibold">{title}</CardTitle>
      </CardHeader>
      <CardContent className="pt-0">{children}</CardContent>
    </Card>
  );
}

export function CommunityTrendsChart({ data }: { data: TrendDataPoint[] }) {
  return (
    <ChartCard title="Community Trends">
      <div className="h-[280px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 5, right: 5, left: -20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
            <XAxis dataKey="month" tick={{ fontSize: 12 }} />
            <YAxis tick={{ fontSize: 12 }} domain={[0, 100]} />
            <Tooltip
              contentStyle={{
                borderRadius: "12px",
                border: "1px solid hsl(var(--border))",
                background: "hsl(var(--card))",
              }}
            />
            <Legend />
            <Bar dataKey="health" name="Health" fill="#4285F4" radius={[4, 4, 0, 0]} />
            <Bar dataKey="satisfaction" name="Satisfaction" fill="#34A853" radius={[4, 4, 0, 0]} />
            <Bar dataKey="airQuality" name="Air Quality" fill="#FBBC05" radius={[4, 4, 0, 0]} />
            <Bar dataKey="mobility" name="Mobility" fill="#EA4335" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </ChartCard>
  );
}

export function RiskAnalysisChart({ data }: { data: RiskDataPoint[] }) {
  return (
    <ChartCard title="Risk Analysis">
      <div className="h-[280px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 5, right: 5, left: -20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
            <XAxis dataKey="week" tick={{ fontSize: 12 }} />
            <YAxis tick={{ fontSize: 12 }} domain={[0, 100]} />
            <Tooltip
              contentStyle={{
                borderRadius: "12px",
                border: "1px solid hsl(var(--border))",
                background: "hsl(var(--card))",
              }}
            />
            <Legend />
            <Line
              type="monotone"
              dataKey="risk"
              name="Risk Level"
              stroke="#EA4335"
              strokeWidth={2}
              dot={{ fill: "#EA4335", r: 4 }}
            />
            <Line
              type="monotone"
              dataKey="threshold"
              name="Threshold"
              stroke="#FBBC05"
              strokeWidth={2}
              strokeDasharray="5 5"
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </ChartCard>
  );
}

export function SectorComparisonChart({ data }: { data: SectorData[] }) {
  return (
    <ChartCard title="Sector Comparison">
      <div className="h-[280px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart data={data} cx="50%" cy="50%" outerRadius="75%">
            <PolarGrid className="stroke-border" />
            <PolarAngleAxis dataKey="sector" tick={{ fontSize: 11 }} />
            <Radar
              name="Score"
              dataKey="score"
              stroke="#4285F4"
              fill="#4285F4"
              fillOpacity={0.3}
              strokeWidth={2}
            />
            <Tooltip
              contentStyle={{
                borderRadius: "12px",
                border: "1px solid hsl(var(--border))",
                background: "hsl(var(--card))",
              }}
            />
          </RadarChart>
        </ResponsiveContainer>
      </div>
    </ChartCard>
  );
}
