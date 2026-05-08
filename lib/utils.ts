import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function hexToRgb(hex: string) {
  const value = hex.replace("#", "");
  const numeric = Number.parseInt(value, 16);
  const r = (numeric >> 16) & 255;
  const g = (numeric >> 8) & 255;
  const b = numeric & 255;
  return `${r} ${g} ${b}`;
}

export function mixHex(hex: string, targetHex: string, weight: number) {
  const normalized = Math.min(1, Math.max(0, weight));
  const source = hex.replace("#", "");
  const target = targetHex.replace("#", "");

  const sourceValue = Number.parseInt(source, 16);
  const targetValue = Number.parseInt(target, 16);

  const sourceRgb = {
    r: (sourceValue >> 16) & 255,
    g: (sourceValue >> 8) & 255,
    b: sourceValue & 255,
  };

  const targetRgb = {
    r: (targetValue >> 16) & 255,
    g: (targetValue >> 8) & 255,
    b: targetValue & 255,
  };

  const r = Math.round(sourceRgb.r + (targetRgb.r - sourceRgb.r) * normalized);
  const g = Math.round(sourceRgb.g + (targetRgb.g - sourceRgb.g) * normalized);
  const b = Math.round(sourceRgb.b + (targetRgb.b - sourceRgb.b) * normalized);

  return `${r} ${g} ${b}`;
}

export function formatDate(date: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(new Date(date));
}

export function renderRichText(content: string) {
  return content.split("\n\n").map((block) => {
    if (block.startsWith("## ")) {
      return { type: "heading" as const, value: block.replace("## ", "").trim() };
    }

    return { type: "paragraph" as const, value: block.trim() };
  });
}
