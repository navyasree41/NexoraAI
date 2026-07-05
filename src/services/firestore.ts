/**
 * Firestore Service Layer
 * Integrates with Google Cloud Firestore
 *
 * Collections: communities, reports, simulations, decision_history, settings
 *
 * TODO: Configure environment variables:
 * - GOOGLE_CLOUD_PROJECT
 * - FIRESTORE_DATABASE_ID (optional, default: (default))
 *
 * TODO: Install @google-cloud/firestore and initialize client
 */

import type { AIReport, Community, Decision, SimulationRecord } from "@/types";
import { aiReports, communities } from "@/data/mock-data";

export interface FirestoreConfig {
  projectId: string;
  databaseId: string;
}

export function getFirestoreConfig(): FirestoreConfig {
  return {
    projectId: process.env.GOOGLE_CLOUD_PROJECT ?? "",
    databaseId: process.env.FIRESTORE_DATABASE_ID ?? "(default)",
  };
}

// --- Communities Collection ---

export async function getCommunities(): Promise<Community[]> {
  // TODO: Replace with Firestore query
  // const db = getFirestore();
  // const snapshot = await db.collection('communities').get();
  void getFirestoreConfig();
  return communities;
}

export async function getCommunityById(id: string): Promise<Community | null> {
  // TODO: Replace with Firestore document fetch
  // const doc = await db.collection('communities').doc(id).get();
  return communities.find((c) => c.id === id) ?? null;
}

export async function updateCommunity(
  id: string,
  data: Partial<Community>
): Promise<Community | null> {
  // TODO: Replace with Firestore update
  // await db.collection('communities').doc(id).update({ ...data, lastUpdated: new Date().toISOString() });
  void data;
  return getCommunityById(id);
}

// --- Reports Collection ---

export async function getReports(communityId?: string): Promise<AIReport[]> {
  // TODO: Replace with Firestore query with optional communityId filter
  if (communityId) {
    return aiReports.filter((r) => r.communityId === communityId);
  }
  return aiReports;
}

export async function getReportById(id: string): Promise<AIReport | null> {
  // TODO: Replace with Firestore document fetch
  return aiReports.find((r) => r.id === id) ?? null;
}

export async function saveReport(report: Omit<AIReport, "id">): Promise<AIReport> {
  // TODO: Replace with Firestore document create
  // const docRef = await db.collection('reports').add(report);
  const newReport: AIReport = {
    ...report,
    id: `r-${Date.now()}`,
  };
  return newReport;
}

// --- Simulations Collection ---

export async function getSimulations(communityId?: string): Promise<SimulationRecord[]> {
  // TODO: Replace with Firestore query
  void communityId;
  return [];
}

export async function saveSimulation(simulation: SimulationRecord): Promise<SimulationRecord> {
  // TODO: Replace with Firestore document create
  // await db.collection('simulations').add({ ...simulation, createdAt: new Date() });
  return simulation;
}

// --- Decision History Collection ---

export async function getDecisionHistory(communityId?: string): Promise<Decision[]> {
  // TODO: Replace with Firestore query ordered by createdAt desc
  void communityId;
  return [];
}

export async function saveDecision(decision: Decision): Promise<Decision> {
  // TODO: Replace with Firestore document create
  // await db.collection('decision_history').add(decision);
  return decision;
}

// --- Settings Collection ---

export async function getSettings(userId: string): Promise<Record<string, unknown>> {
  // TODO: Replace with Firestore document fetch
  // const doc = await db.collection('settings').doc(userId).get();
  void userId;
  return {
    theme: "system",
    notifications: true,
    defaultCommunity: "metro-central",
  };
}

export async function updateSettings(
  userId: string,
  settings: Record<string, unknown>
): Promise<Record<string, unknown>> {
  // TODO: Replace with Firestore document set/merge
  void userId;
  return settings;
}
