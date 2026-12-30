import {
  BarChart3, Binary, Globe, CheckSquare, Leaf, Home, Database,
  Users, Shield, Zap, Cpu,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

/**
 * The service registry — one entry per division.
 *
 * Header, footer, home grid, /services hub, the pricing calculator and the
 * sitemap all read from this list. Adding a service here wires it everywhere;
 * previously /services/iot existed as a page and a sitemap entry but was linked
 * from nowhere on the site.
 */
export type Service = {
  slug: string;
  name: string;
  /** Short label used where space is tight (nav, footer). */
  shortName?: string;
  tagline: string;
  description: string;
  icon: LucideIcon;
  features: string[];
  /**
   * Starting price in NGN for the smallest engagement, used by the pricing
   * calculator. TODO(owner): confirm the three newest figures — data-analysis,
   * ai-workspace and digital-training were not in the original calculator.
   */
  basePrice: number;
  /** Shown first on the home grid and the hub page. */
  featured?: boolean;
  /**
   * Requires someone physically on site (cabling, mounting, panels, sensors).
   * These are the divisions local search actually matters for — the software
   * divisions are delivered remotely nationwide.
   */
  onSite?: boolean;
};

export const SERVICES: Service[] = [
  {
    slug: "data-analysis",
    name: "Data Analysis & Insights",
    shortName: "Data Analysis",
    tagline: "Expert insights & visualization",
    description:
      "Turn raw business data into strategic intelligence — predictive models, live dashboards, and AI-driven forecasting built for real operations.",
    icon: BarChart3,
    features: [
      "Predictive business modeling",
      "Real-time dashboards",
      "Customer behavior analysis",
      "AI trend forecasting",
    ],
    basePrice: 250000,
    featured: true,
  },
  {
    slug: "ai-workspace",
    name: "AI Workspace Apps",
    tagline: "Intelligent automation tools",
    description:
      "Custom internal tools supercharged with AI — automate repetitive work so your team focuses on high-value output.",
    icon: Binary,
    features: [
      "Custom LLM integration",
      "Automated document AI",
      "Intelligent knowledge bases",
      "AI team assistants",
    ],
    basePrice: 300000,
    featured: true,
  },
  {
    slug: "web-development",
    name: "Web Development",
    tagline: "Fast, beautiful, revenue-generating apps",
    description:
      "Full-stack web platforms engineered for speed, search visibility, and conversion — not just good looks.",
    icon: Globe,
    features: [
      "Custom frontend & backend",
      "E-commerce integration",
      "PWA & mobile-ready",
    ],
    basePrice: 200000,
  },
  {
    slug: "task-management",
    name: "Task Management",
    tagline: "Veriflow, CivicDesk & more",
    description:
      "Custom workflow platforms that replace WhatsApp chaos and spreadsheets with accountability and real-time visibility.",
    icon: CheckSquare,
    features: [
      "Custom Kanban boards",
      "Team real-time sync",
      "Automated reporting",
    ],
    basePrice: 150000,
  },
  {
    slug: "smart-farming",
    name: "Smart Farming",
    tagline: "IoT-powered agriculture",
    description:
      "Sensor networks and automated irrigation that replace guesswork with field data — from the soil to your phone screen.",
    icon: Leaf,
    features: [
      "Soil & climate sensors",
      "Auto-irrigation control",
      "AI crop monitoring",
    ],
    basePrice: 300000,
    onSite: true,
  },
  {
    slug: "home-automation",
    name: "Home Automation & CCTV",
    tagline: "Smart home. Total control.",
    description:
      "Professional CCTV installation and smart home systems — tidy cabling, clean mounting, and live viewing from anywhere.",
    icon: Home,
    features: [
      "CCTV installation",
      "Remote phone control",
      "Smart gate & lighting",
    ],
    basePrice: 250000,
    onSite: true,
  },
  {
    slug: "document-digitalization",
    name: "Document Digitalization",
    tagline: "Paper to searchable intelligence",
    description:
      "High-volume scanning and intelligent indexing that turn physical archives into a searchable competitive advantage.",
    icon: Database,
    features: [
      "High-volume OCR scanning",
      "Auto-classification",
      "Full-text search",
    ],
    basePrice: 100000,
    onSite: true,
  },
  {
    slug: "digital-training",
    name: "Digital Training",
    tagline: "Empowering Africa's tech talent",
    description:
      "Practical, project-based training in full-stack development and data science, with one-on-one mentorship.",
    icon: Users,
    features: [
      "Full-stack development",
      "Data science classes",
      "1-on-1 mentorship",
    ],
    basePrice: 80000,
  },
  {
    slug: "networking",
    name: "Networking & Security",
    tagline: "Enterprise-grade protection",
    description:
      "Network design, installation and hardening — structured cabling, firewalls, VPNs and ongoing maintenance.",
    icon: Shield,
    features: [
      "Network design & install",
      "Firewall & VPN",
      "Monitoring & maintenance",
    ],
    basePrice: 200000,
    onSite: true,
  },
  {
    slug: "energy",
    name: "Energy Solutions",
    tagline: "Reliable power for Africa",
    description:
      "Solar and battery systems sized to your actual load, with dashboards that show exactly what you are generating and spending.",
    icon: Zap,
    features: [
      "Solar panel installation",
      "Battery storage",
      "Energy dashboards",
    ],
    basePrice: 180000,
    onSite: true,
  },
  {
    slug: "iot",
    name: "IoT Solutions",
    tagline: "Connected ecosystems that think",
    description:
      "Custom IoT device design, sensor networks and real-time monitoring platforms for industrial and commercial operations.",
    icon: Cpu,
    features: [
      "Custom device design",
      "Sensor network rollout",
      "Real-time monitoring platforms",
    ],
    basePrice: 350000,
    onSite: true,
  },
];

export const getService = (slug: string) =>
  SERVICES.find((s) => s.slug === slug);

export const serviceHref = (slug: string) => `/services/${slug}/`;
