import type { BlogPost, SiteContent } from "@/lib/types";

const featureCopy = [
  ["Private by default", "Chats, media, and moments feel intentional with secure flows designed for modern conversations.", "ShieldCheck"],
  ["Instant sync", "Move between phone and desktop without losing context, drafts, or your visual rhythm.", "Smartphone"],
  ["Voice with clarity", "Crisp calling, spatial audio polish, and buttery transitions make every call feel premium.", "Mic2"],
  ["Smart spaces", "Create topic rooms, collections, and shared drop zones that stay tidy automatically.", "Layers3"],
  ["Rich expression", "Animated reactions, sticker-ready sharing, and personal themes create a more human inbox.", "Sparkles"],
  ["Focused control", "Filter noise, pin what matters, and choose exactly how the app looks and feels.", "SlidersHorizontal"],
  ["Fast media", "Send photos, files, and links with previews that open quickly even on slower connections.", "Image"],
  ["Developer ready", "A modern API, webhooks, and team tooling open the app to creators and integrations.", "Code2"],
];

export const defaultSiteContent: SiteContent = {
  appName: "Mr Chats",
  taglineShort: "The premium conversation app for modern teams and communities.",
  languageLabel: "Language",
  navItems: [
    { label: "Home", href: "#home" },
    { label: "Features", href: "#features" },
    { label: "Blog", href: "#blog" },
    { label: "Developers", href: "#developers" },
    { label: "Careers", href: "#careers" },
    { label: "Donate", href: "#donate" },
    { label: "Language", href: "#footer" },
  ],
  hero: {
    eyebrow: "A premium mobile messaging platform",
    title: "Calm, cinematic messaging for the people who care how software feels.",
    tagline: "Mr Chats blends privacy, visual elegance, and thoughtful tools into one refined mobile experience.",
    description:
      "Built for teams, creators, and communities that want a messaging app with taste. Every surface is optimized for clarity, speed, and trust.",
    primaryCta: "Download App",
    secondaryCta: "Join Waitlist",
    statLabel: "Early access requests",
    statValue: "28K+",
    heroMockups: ["/mockups/1", "/mockups/2", "/mockups/3"],
  },
  showcaseHeading: "Every screen feels intentional.",
  showcaseDescription:
    "From the first message to the last notification, each interface is designed to feel premium, useful, and beautifully paced.",
  featuresHeading: "Crafted like a flagship product, not a template.",
  featuresDescription:
    "A polished foundation for secure messaging, expressive collaboration, and clean admin-friendly growth.",
  features: featureCopy.map(([title, description, icon]) => ({
    title,
    description,
    icon,
  })),
  stepsHeading: "How it works",
  stepsDescription:
    "A frictionless journey from install to daily habit, designed for fast onboarding and deep retention.",
  steps: [
    {
      title: "Create your space",
      description: "Start with your profile, choose a visual theme, and invite the people who matter most.",
    },
    {
      title: "Organize conversations",
      description: "Use rooms, quick pins, and smart inbox controls to keep work and life flowing separately.",
    },
    {
      title: "Share richly",
      description: "Send voice, media, links, and files through interfaces optimized for speed and clarity.",
    },
    {
      title: "Grow confidently",
      description: "Expand with developer tools, community features, and a settings experience built for trust.",
    },
  ],
  blogHeading: "Fresh thinking from the product team.",
  blogDescription:
    "Updates, launch notes, design philosophy, and messaging infrastructure stories published dynamically from the built-in admin panel.",
  cta: {
    title: "Download the app and bring your people into a calmer inbox.",
    description:
      "Available for iPhone and Android, with QR-based handoff for instant installs and a waitlist for upcoming releases.",
    appStoreLabel: "Download on the App Store",
    googlePlayLabel: "Get it on Google Play",
    qrCodeImage: "/mockups/qr",
  },
  footer: {
    title: "Mr Chats",
    description: "Premium mobile messaging with a sharp visual language, thoughtful controls, and secure foundations.",
    copyright: "Copyright 2026 Mr Chats. All rights reserved.",
    socialLinks: [
      { label: "X", href: "https://x.com" },
      { label: "Instagram", href: "https://instagram.com" },
      { label: "GitHub", href: "https://github.com" },
      { label: "LinkedIn", href: "https://linkedin.com" },
    ],
  },
  theme: {
    primary: "#68e1fd",
    secondary: "#f6d365",
    tertiary: "#8b5cf6",
    surface: "#07111f",
    text: "#f7fbff",
  },
  screenshots: Array.from({ length: 25 }, (_, index) => {
    const number = index + 1;
    const labels = [
      "Inbox focus",
      "Ambient voice rooms",
      "Profile themes",
      "Media stacks",
      "Group controls",
      "Reaction moments",
      "Desktop handoff",
      "Secure attachments",
      "Rich notifications",
      "Call polish",
      "Smart folders",
      "Custom themes",
      "Creator spaces",
      "Broadcast tools",
      "Pinned collections",
      "Dark elegance",
      "Story cards",
      "Audio snippets",
      "Analytics pulse",
      "Invite flow",
      "Search clarity",
      "Mod controls",
      "Quick share",
      "Settings calm",
      "Launch dashboard",
    ];

    return {
      id: String(number),
      title: labels[index],
      description:
        "Designed to keep information legible, actions obvious, and motion comfortably refined across every touchpoint.",
      image: `/mockups/${number}`,
    };
  }),
};

export const defaultBlogs: BlogPost[] = [
  {
    slug: "designing-a-calmer-mobile-inbox",
    title: "Designing a calmer mobile inbox",
    excerpt: "How spacing, motion, and contrast choices reduce cognitive overload in fast-moving chat products.",
    category: "Design",
    readTime: "5 min read",
    publishedAt: "2026-04-18",
    coverImage: "/mockups/21",
    content:
      "## Why calm matters\n\nMessaging products are often built around urgency, but the best products balance immediacy with emotional control.\n\n## Designing with restraint\n\nWe use softer gradients, gentler motion, and generous spacing so content leads while chrome recedes.\n\n## The result\n\nPeople feel faster because the interface stops demanding attention and starts supporting it.",
  },
  {
    slug: "why-we-moved-the-admin-to-supabase",
    title: "Why we moved the admin to Supabase",
    excerpt: "A lightweight content system can still feel powerful while being production-safe for serverless deployments.",
    category: "Engineering",
    readTime: "6 min read",
    publishedAt: "2026-03-29",
    coverImage: "/mockups/22",
    content:
      "## Why the shift mattered\n\nServerless deployments need storage that survives cold starts, scaling, and immutable filesystems.\n\n## Practical control\n\nSupabase gives the admin panel durable tables, secure uploads, and a simpler deployment story without losing the lightweight editing experience.\n\n## Better in production\n\nThe result is a cleaner path for Vercel deployments, consistent admin sessions, and storage that behaves the same locally and in production.",
  },
  {
    slug: "shipping-motion-that-earns-its-place",
    title: "Shipping motion that earns its place",
    excerpt: "Animation should guide attention, not distract from content. Here is how we keep that balance.",
    category: "Product",
    readTime: "4 min read",
    publishedAt: "2026-02-14",
    coverImage: "/mockups/23",
    content:
      "## Motion with purpose\n\nEvery reveal, hover, and scroll interaction is mapped to hierarchy or feedback.\n\n## Timing and trust\n\nShort durations, soft easing, and staggered entrances make the site feel premium without feeling slow.\n\n## What we avoid\n\nNoise, novelty for its own sake, and animation that competes with the user’s task.",
  },
];
