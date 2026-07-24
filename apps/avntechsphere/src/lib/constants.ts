// src/lib/constants.ts

import type { NavigationItem, ServiceCategory, ToolCategory } from "@/types";

export const SITE_CONFIG = {
  name: "AVN TechSphere",
  shortName: "AVN",
  url: "https://avntechsphere.com",
  description:
    "Cybersecurity knowledge, practical security tools, cloud expertise, and professional consulting services.",
  tagline: "Secure Today. Empower Tomorrow.",
  author: "AVN TechSphere",
  email: "contact@avntechsphere.com",
};

export const NAVIGATION: NavigationItem[] = [
  { title: "Home", href: "/" },
  { title: "Articles", href: "/articles" },
  { title: "Services", href: "/services" },
  { title: "Tools", href: "/tools" },
  { title: "Learning", href: "/learning" },
  { title: "Downloads", href: "/downloads" },
  { title: "News", href: "/news" },
  { title: "About", href: "/about" },
  { title: "Contact", href: "/contact" },
];

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    title: "Cybersecurity Consultation",
    description: "Professional cybersecurity guidance and risk assessments.",
    slug: "consultation",
  },
  {
    title: "AWS Security Review",
    description: "Cloud security assessment and best practices.",
    slug: "aws-security",
  },
  {
    title: "Microsoft 365 Security",
    description: "Protect Microsoft 365 and Entra ID environments.",
    slug: "m365-security",
  },
  {
    title: "Endpoint Security",
    description: "Windows, macOS, Android and iPhone protection.",
    slug: "endpoint-security",
  },
  {
    title: "Home Network Security",
    description: "Secure Wi-Fi, routers and IoT devices.",
    slug: "home-network",
  },
  {
    title: "Cyber Awareness Training",
    description: "Training for students, families and businesses.",
    slug: "training",
  },
];

export const TOOL_CATEGORIES: ToolCategory[] = [
  { title: "Password Generator", slug: "password-generator" },
  { title: "Password Strength Checker", slug: "password-checker" },
  { title: "Hash Generator", slug: "hash-generator" },
  { title: "Base64 Tool", slug: "base64" },
  { title: "WHOIS Lookup", slug: "whois" },
  { title: "IP Lookup", slug: "ip-lookup" },
  { title: "Security Headers", slug: "security-headers" },
  { title: "SSL Checker", slug: "ssl-checker" },
];

export const SOCIAL_LINKS = {
  github: "https://github.com/",
  linkedin: "https://linkedin.com/",
  instagram: "https://instagram.com/",
  youtube: "https://youtube.com/",
};

export const COMPANY_STATS = [
  {
    label: "Cybersecurity Articles",
    value: "100+",
  },
  {
    label: "Security Tools",
    value: "20+",
  },
  {
    label: "Security Services",
    value: "10+",
  },
  {
    label: "Learning Resources",
    value: "500+",
  },
];
