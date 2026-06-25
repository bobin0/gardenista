import type { LucideIcon } from "lucide-react";

export interface Service {
  title: string;
  description: string;
  icon: LucideIcon;
  image: string;
}

export interface Project {
  title: string;
  category: string;
  image: string;
  span: "wide" | "tall" | "normal";
}

export interface Testimonial {
  name: string;
  location: string;
  quote: string;
  rating: number;
}

export interface Stat {
  value: number;
  suffix: string;
  label: string;
}

export interface Advantage {
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface StoryStep {
  step: string;
  title: string;
  description: string;
  image: string;
}
