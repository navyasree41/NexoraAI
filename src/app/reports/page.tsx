"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Calendar,
  Download,
  FileText,
  Loader2,
  Plus,
  Sparkles,
} from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { AiSummary } from "@/components/shared/ai-summary";
import { CommunityTrendsChart } from "@/components/charts/community-charts";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useApp } from "@/components/providers/app-provider";
import { aiReports } from "@/data/mock-data";
import type { AIReport } from "@/types";

function ReportCard({
  report,
  isSelected,
  onClick,
}: {
  report: AIReport;
  isSelected: boolean;
  onClick: () => void;
}) {
  return (
    <motion.div whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }}>
      <Card
        className={`cursor-pointer transition-all glass-card border-0 ${
          isSelected ? "ring-2 ring-primary" : ""
        }`}
        onClick={onClick}
      >
        <CardContent className="p-5">
          <div className="flex items-start justify-between">
            <FileText className="h-5 w-5 text-primary" />
            <Badge variant="secondary">{report.confidence}%</Badge>
          </div>
          <h3 className="mt-3 font-semibold line-clamp-2">{report.title}</h3>
          <p className="mt-1 text-xs text-muted-foreground line-clamp-2">{report.summary}</p>
          <div className="mt-3 flex items-center gap-1 text-[10px] text-muted-foreground">
            <Calendar className="h-3 w-3" />
            {new Date(report.createdAt).toLocaleDateString()}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

export default function ReportsPage() {
  const { selectedCommunityId } = useApp();
  const [selectedReport, setSelectedReport] = useState<AIReport>(aiReports[0]);
  const [generating, setGenerating] = useState(false);
  const [exportMessage, setExportMessage] = useState("");

  const handleGenerate = async () => {
    setGenerating(true);
    try {
      const response = await fetch("/api/report", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ communityId: selectedCommunityId }),
      });
      const data = await response.json();
      const newReport: AIReport = {
        id: `r-${Date.now()}`,
        title: "AI-Generated Community Report",
        createdAt: new Date().toISOString(),
        communityId: selectedCommunityId,
        summary: data.summary,
        keyFindings: data.keyFindings,
        recommendations: data.recommendations,
        risks: data.risks,
        impactAnalysis: data.impactAnalysis,
        nextSteps: data.nextSteps,
        confidence: data.confidence,
        chartData: selectedReport.chartData,
      };
      setSelectedReport(newReport);
    } finally {
      setGenerating(false);
    }
  };

  const handleExport = () => {
    // TODO: Implement PDF export via Cloud Run /api/report/export
    setExportMessage("PDF export will be available when Cloud Run backend is connected.");
    setTimeout(() => setExportMessage(""), 3000);
  };

  return (
    <div className="space-y-8">
      <PageHeader title="AI Reports" subtitle="Professional decision intelligence reports with explainability.">
        <Button onClick={handleGenerate} disabled={generating} className="gap-2">
          {generating ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Plus className="h-4 w-4" />
          )}
          Generate Report
        </Button>
        <Button variant="outline" onClick={handleExport} className="gap-2">
          <Download className="h-4 w-4" />
          Export PDF
        </Button>
      </PageHeader>

      {exportMessage && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-sm text-muted-foreground rounded-xl bg-muted/50 p-3"
        >
          {exportMessage}
        </motion.p>
      )}

      <div className="grid gap-6 lg:grid-cols-3">
        <section>
          <h2 className="mb-4 text-lg font-semibold">Recent Reports</h2>
          <div className="space-y-3">
            {aiReports.map((report) => (
              <ReportCard
                key={report.id}
                report={report}
                isSelected={selectedReport.id === report.id}
                onClick={() => setSelectedReport(report)}
              />
            ))}
          </div>
        </section>

        <section className="lg:col-span-2 space-y-6">
          <AiSummary
            summary={selectedReport.summary}
            confidence={selectedReport.confidence}
            title={selectedReport.title}
          />

          <div className="grid gap-6 lg:grid-cols-2">
            <Card className="glass-card border-0">
              <CardHeader>
                <CardTitle className="text-base">Key Findings</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {selectedReport.keyFindings.map((finding, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm">
                      <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      {finding}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card className="glass-card border-0">
              <CardHeader>
                <CardTitle className="text-base">Recommendations</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {selectedReport.recommendations.map((rec, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-google-green" />
                      {rec}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>

          <Card className="glass-card border-0">
            <CardHeader>
              <CardTitle className="text-base">Impact Analysis</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {selectedReport.impactAnalysis}
              </p>
            </CardContent>
          </Card>

          <CommunityTrendsChart data={selectedReport.chartData} />

          <Card className="glass-card border-0">
            <CardHeader>
              <CardTitle className="text-base">Next Steps</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {selectedReport.nextSteps.map((step, i) => (
                  <Badge key={i} variant="outline" className="py-1.5">
                    {i + 1}. {step}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  );
}
