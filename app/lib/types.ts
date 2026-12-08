export interface Project {
  id: string;
  title: string;
  category: string;
  type: 'mobile' | 'web' | 'ml' | 'video'; // Added video type
  videoUrl?: string; // Made optional for AI projects using images
  imageUrl?: string; // For AI/ML projects using static images
  projectLink?: string;
  description: string;
  technologies?: string[]; // Made optional as we're not displaying this
  year?: string;
  image?: string; // Made optional as we're using videos
  link?: string;
  testimonial?: string; // Customer feedback/testimonial
  techStack?: string; // Tech stack string
  iconName?: string; // Optional icon name for products
  brief?: string;
  overview?: string;
  operationalScope?: string;
}

export interface CursorPosition {
  x: number;
  y: number;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  expertise: string[];
  description: string;
}

export interface ContactForm {
  name: string;
  email: string;
  phone: string;
  projectType: string;
  message: string;
}

export interface TestimonialItem {
  id: string;
  author: string;
  role: string;
  company: string;
  project: string;
  language: 'en' | 'hi';
  originalQuote: string;
  englishTranslation?: string;
  rating: number;
}