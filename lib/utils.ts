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
