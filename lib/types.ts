export type NavItem = {
  label: string;
  href: string;
};

export type HeroContent = {
  eyebrow: string;
  title: string;
  tagline: string;
  description: string;
  primaryCta: string;
  secondaryCta: string;
  statLabel: string;
  statValue: string;
  heroMockups: string[];
};

export type FeatureItem = {
  title: string;
  description: string;
  icon: string;
};

export type StepItem = {
  title: string;
  description: string;
};

export type ScreenshotItem = {
  id: string;
  title: string;
  description: string;
  image: string;
};

export type CtaContent = {
  title: string;
  description: string;
  appStoreLabel: string;
  googlePlayLabel: string;
  qrCodeImage: string;
};

export type FooterContent = {
  title: string;
  description: string;
  copyright: string;
  socialLinks: Array<{
    label: string;
    href: string;
  }>;
};

export type ThemeContent = {
  primary: string;
  secondary: string;
  tertiary: string;
  surface: string;
  text: string;
};

export type SiteContent = {
  appName: string;
  taglineShort: string;
  languageLabel: string;
  navItems: NavItem[];
  hero: HeroContent;
  showcaseHeading: string;
  showcaseDescription: string;
  featuresHeading: string;
  featuresDescription: string;
  features: FeatureItem[];
  stepsHeading: string;
  stepsDescription: string;
  steps: StepItem[];
  blogHeading: string;
  blogDescription: string;
  cta: CtaContent;
  footer: FooterContent;
  theme: ThemeContent;
  screenshots: ScreenshotItem[];
};

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  publishedAt: string;
  coverImage: string;
  content: string;
};

export type WaitlistSubmission = {
  id: string;
  name: string;
  email: string;
  message?: string;
  createdAt: string;
  ipHash: string;
};

export type AdminConfig = {
  installed: boolean;
  email: string;
  passwordHash: string;
  storageMode: "json" | "supabase";
  createdAt: string;
};

export type SessionRecord = {
  tokenHash: string;
  createdAt: string;
  expiresAt: string;
};
