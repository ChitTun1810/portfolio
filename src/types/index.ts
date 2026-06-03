export interface Profile {
  id: string;
  name: string;
  title: string;
  tagline: string;
  bio: string;
  avatar: string;
  location: string;
  email: string;
  phone: string;
  github: string;
  linkedin: string;
  twitter: string;
  website: string;
  roles: string[];
  experience_years: string;
  projects_count: string;
  clients_count: string;
  cv_url: string;
}

export interface Skill {
  id: string;
  name: string;
  category: string;
  level: number;
  icon: string;
  order: number;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  tech: string[];
  github: string;
  live: string;
  featured: boolean;
  category: string;
  order: number;
}

export interface Experience {
  id: string;
  type: 'work' | 'education';
  title: string;
  company: string;
  location: string;
  period: string;
  description: string;
  skills: string[];
  order: number;
}

export interface Message {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  read: boolean;
  createdAt: string;
}

export interface Settings {
  id: string;
  maintenanceMode: boolean;
  siteTitle: string;
  metaDescription: string;
}

export interface SessionData {
  isAdmin: boolean;
}
