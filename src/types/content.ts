export interface FaqItem {
  question: string;
  answer: string;
}

export interface FeatureCard {
  emoji: string;
  title: string;
  description: string;
}

export interface StepItem {
  number: string;
  circleBg: string;
  title: string;
  description: string;
}

export interface AffiliateStep {
  emoji: string;
  title: string;
  description: string;
}

export interface FooterLink {
  label: string;
  href?: string;
}
