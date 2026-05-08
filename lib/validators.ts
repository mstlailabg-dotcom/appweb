import { z } from "zod";

export const waitlistSchema = z.object({
  name: z.string().min(2).max(80),
  email: z.string().email().max(160),
  message: z.string().max(500).optional().or(z.literal("")),
  honey: z.string().max(0).optional().or(z.literal("")),
});

export const installSchema = z.object({
  email: z.string().email().max(160),
  password: z.string().min(8).max(120),
});

export const loginSchema = installSchema;

export const contentSchema = z.object({
  appName: z.string().min(2).max(60),
  taglineShort: z.string().min(8).max(140),
  languageLabel: z.string().min(2).max(40),
  navItems: z.array(z.object({ label: z.string().min(2).max(30), href: z.string().min(1).max(50) })),
  hero: z.object({
    eyebrow: z.string().min(2).max(80),
    title: z.string().min(12).max(160),
    tagline: z.string().min(12).max(180),
    description: z.string().min(20).max(260),
    primaryCta: z.string().min(2).max(40),
    secondaryCta: z.string().min(2).max(40),
    statLabel: z.string().min(2).max(40),
    statValue: z.string().min(1).max(20),
    heroMockups: z.array(z.string().min(1).max(260)).min(1).max(5),
  }),
  showcaseHeading: z.string().min(4).max(80),
  showcaseDescription: z.string().min(10).max(220),
  featuresHeading: z.string().min(4).max(80),
  featuresDescription: z.string().min(10).max(220),
  features: z
    .array(
      z.object({
        title: z.string().min(3).max(60),
        description: z.string().min(12).max(200),
        icon: z.string().min(2).max(40),
      }),
    )
    .min(6)
    .max(12),
  stepsHeading: z.string().min(4).max(80),
  stepsDescription: z.string().min(10).max(220),
  steps: z
    .array(
      z.object({
        title: z.string().min(3).max(60),
        description: z.string().min(12).max(200),
      }),
    )
    .min(3)
    .max(6),
  blogHeading: z.string().min(4).max(80),
  blogDescription: z.string().min(10).max(220),
  cta: z.object({
    title: z.string().min(8).max(120),
    description: z.string().min(12).max(220),
    appStoreLabel: z.string().min(4).max(60),
    googlePlayLabel: z.string().min(4).max(60),
    qrCodeImage: z.string().min(1).max(260),
  }),
  footer: z.object({
    title: z.string().min(2).max(40),
    description: z.string().min(12).max(200),
    copyright: z.string().min(4).max(120),
    socialLinks: z.array(z.object({ label: z.string().min(1).max(30), href: z.string().url().max(220) })).min(2).max(8),
  }),
  theme: z.object({
    primary: z.string().regex(/^#([0-9a-fA-F]{6})$/),
    secondary: z.string().regex(/^#([0-9a-fA-F]{6})$/),
    tertiary: z.string().regex(/^#([0-9a-fA-F]{6})$/),
    surface: z.string().regex(/^#([0-9a-fA-F]{6})$/),
    text: z.string().regex(/^#([0-9a-fA-F]{6})$/),
  }),
  screenshots: z
    .array(
      z.object({
        id: z.string().min(1).max(20),
        title: z.string().min(2).max(60),
        description: z.string().min(12).max(200),
        image: z.string().min(1).max(260),
      }),
    )
    .min(25)
    .max(40),
});

export const blogSchema = z.object({
  slug: z.string().min(3).max(100),
  title: z.string().min(8).max(120),
  excerpt: z.string().min(20).max(220),
  category: z.string().min(2).max(40),
  readTime: z.string().min(4).max(20),
  publishedAt: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  coverImage: z.string().min(1).max(260),
  content: z.string().min(40).max(20000),
});

