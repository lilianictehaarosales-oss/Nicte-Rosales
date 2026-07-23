export type PageTab = 'home' | 'profile' | 'solutions' | 'blog';

export interface Article {
  id: string;
  title: string;
  category: 'Ciencias Sociales' | 'Comunicación' | 'Innovación Educativa' | 'Liderazgo Académico';
  readTime: string;
  date: string;
  excerpt: string;
  content: string;
  imageUrl: string;
  imageAlt: string;
  isFeatured?: boolean;
  tags: string[];
}

export interface ServiceItem {
  id: string;
  title: string;
  icon: string;
  shortDescription: string;
  fullDescription: string;
  outcomes: string[];
}

export interface ConsultancyBooking {
  name: string;
  email: string;
  institution: string;
  role: string;
  serviceInterest: string;
  preferredDate: string;
  message: string;
}
