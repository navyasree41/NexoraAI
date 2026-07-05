import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPercent(value: number): string {
  return `${Math.round(value)}%`;
}

export function formatScore(value: number): string {
  return `${value}/100`;
}

export function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return "Good Morning";
  if (hour < 17) return "Good Afternoon";
  return "Good Evening";
}

export function getRiskColor(level: "low" | "medium" | "high"): string {
  const colors = {
    low: "text-google-green",
    medium: "text-google-yellow",
    high: "text-google-red",
  };
  return colors[level];
}

export function getRiskBg(level: "low" | "medium" | "high"): string {
  const colors = {
    low: "bg-google-green/10 text-google-green",
    medium: "bg-google-yellow/10 text-google-yellow",
    high: "bg-google-red/10 text-google-red",
  };
  return colors[level];
}
