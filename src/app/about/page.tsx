"use client";

import { motion } from "framer-motion";
import {
  Brain,
  Cloud,
  Database,
  GitBranch,
  Server,
  Shield,
  Target,
  Users,
} from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const cloudServices = [
  {
    name: "Vertex AI",
    description: "Gemini 2.5 Flash powers all decision intelligence, recommendations, and explainability.",
    icon: Brain,
    color: "text-google-blue",
  },
  {
    name: "Cloud Run",
    description: "REST API backend exposing /analyze, /recommend, /simulate, and /report endpoints.",
    icon: Server,
    color: "text-google-green",
  },
  {
    name: "Firestore",
    description: "Stores communities, reports, simulations, decision history, and settings.",
    icon: Database,
    color: "text-google-yellow",
  },
];

const team = [
  { name: "NexoraAI Team", role: "Decision Intelligence Platform" },
];

const flowSteps = [
  "Community Dataset",
  "Data Analysis",
  "Pattern Detection",
  "Risk Identification",
  "Prediction",
  "Decision Recommendation",
  "Impact Simulation",
  "Explainability",
  "Report Generation",
];

export default function AboutPage() {
  return (
    <div className="space-y-8">
      <PageHeader
        title="About NexoraAI"
        subtitle="AI-Powered Decision Intelligence Platform for Smarter Communities"
      />

      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-3xl bg-gradient-to-br from-primary/10 via-background to-secondary/10 p-6 lg:p-8"
      >
        <div className="flex items-start gap-4">
          <div className="rounded-2xl bg-primary/10 p-4 text-3xl">🏙</div>
          <div>
            <h2 className="text-xl font-bold">Project Vision</h2>
            <p className="mt-2 text-muted-foreground leading-relaxed">
              NexoraAI transforms community data into intelligent decisions. Unlike traditional
              dashboards that only visualize information, NexoraAI provides AI-generated insights,
              predictions, recommendations, and impact analysis — all with full explainability.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <Badge variant="secondary">
                <Target className="mr-1 h-3 w-3" />
                Decision Intelligence
              </Badge>
              <Badge variant="secondary">
                <Shield className="mr-1 h-3 w-3" />
                Responsible AI
              </Badge>
              <Badge variant="secondary">
                <Cloud className="mr-1 h-3 w-3" />
                Google Cloud
              </Badge>
            </div>
          </div>
        </div>
      </motion.section>

      <section>
        <h2 className="mb-4 text-lg font-semibold">Architecture</h2>
        <Card className="glass-card border-0 overflow-hidden">
          <CardContent className="p-6">
            <div className="grid gap-4 md:grid-cols-3">
              <div className="rounded-2xl border-2 border-dashed border-primary/30 p-4 text-center">
                <p className="text-sm font-semibold text-primary">Frontend</p>
                <p className="mt-1 text-xs text-muted-foreground">Next.js 15 · TypeScript · Tailwind</p>
              </div>
              <div className="rounded-2xl border-2 border-dashed border-google-green/30 p-4 text-center">
                <p className="text-sm font-semibold text-google-green">API Layer</p>
                <p className="mt-1 text-xs text-muted-foreground">Cloud Run · Next.js API Routes</p>
              </div>
              <div className="rounded-2xl border-2 border-dashed border-google-yellow/30 p-4 text-center">
                <p className="text-sm font-semibold text-google-yellow">AI Engine</p>
                <p className="mt-1 text-xs text-muted-foreground">Vertex AI · Gemini 2.5 Flash</p>
              </div>
            </div>

            <div className="my-6 flex justify-center">
              <GitBranch className="h-8 w-8 text-muted-foreground rotate-90" />
            </div>

            <div className="flex flex-wrap justify-center gap-2">
              {flowSteps.map((step, i) => (
                <div key={step} className="flex items-center gap-2">
                  <Badge variant="outline" className="py-1">
                    {step}
                  </Badge>
                  {i < flowSteps.length - 1 && (
                    <span className="text-muted-foreground">→</span>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </section>

      <section>
        <h2 className="mb-4 text-lg font-semibold">Google Cloud Services</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {cloudServices.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="glass-card border-0 h-full">
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <div className="rounded-xl bg-muted p-2">
                        <Icon className={`h-5 w-5 ${service.color}`} />
                      </div>
                      <CardTitle className="text-base">{service.name}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">{service.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </section>

      <section>
        <h2 className="mb-4 text-lg font-semibold">Team</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {team.map((member) => (
            <Card key={member.name} className="glass-card border-0">
              <CardContent className="flex items-center gap-4 p-5">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                  <Users className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <p className="font-semibold">{member.name}</p>
                  <p className="text-sm text-muted-foreground">{member.role}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
