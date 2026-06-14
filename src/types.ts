export interface Project {
  id: string;
  title: string;
  description: string;
  overview: string;
  tech: string[];
  image: string;
  demoUrl: string;
  githubUrl: string;
  category: 'frontend' | 'backend' | 'fullstack' | 'design';
  featured: boolean;
  metrics?: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string; // Lucide icon name
  features: string[];
  deliveryTime: string;
  priceEstimate: string;
}

export interface TimelineItem {
  id: string;
  year: string;
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  completed: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  content: string;
  rating: number;
  avatarSeed: string;
}

export interface SkillGroup {
  category: string;
  items: { name: string; level: number; info?: string }[];
}
