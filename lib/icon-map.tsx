import {
  ArrowRight,
  Code2,
  Globe2,
  HeartHandshake,
  Image,
  Layers3,
  Mic2,
  ShieldCheck,
  SlidersHorizontal,
  Smartphone,
  Sparkles,
  type LucideIcon,
} from "lucide-react";

const icons: Record<string, LucideIcon> = {
  ShieldCheck,
  Smartphone,
  Mic2,
  Layers3,
  Sparkles,
  SlidersHorizontal,
  Image,
  Code2,
  ArrowRight,
  Globe2,
  HeartHandshake,
};

export function getIcon(name: string) {
  return icons[name] ?? Sparkles;
}

