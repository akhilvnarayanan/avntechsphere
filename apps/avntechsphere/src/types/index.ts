// src/types/index.ts

export interface NavigationItem {
  title: string;
  href: string;
}

export interface Category {
  title: string;
  slug: string;
}

export interface ToolCategory extends Category {}

export interface ServiceCategory extends Category {
  description: string;
}

export interface Article {
  id: string;
  title: string;
  slug: string;
  summary: string;
  content: string;
  category: string;
  image?: string;
  author: string;
  publishedAt: string;
  readingTime: number;
  tags: string[];
}

export interface Tool {
  id: string;
  name: string;
  slug: string;
  description: string;
  icon?: string;
}

export interface Service {
  id: string;
  title: string;
  slug: string;
  description: string;
  icon?: string;
}

export interface Video {
  id: string;
  title: string;
  platform: "youtube" | "instagram";
  url: string;
  thumbnail: string;
}

export interface Download {
  id: string;
  title: string;
  category: string;
  fileUrl: string;
}

export interface Testimonial {
  id: string;
  name: string;
  company?: string;
  feedback: string;
  rating: number;
}

export interface NewsletterSubscriber {
  email: string;
}
