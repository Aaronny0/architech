export enum Language {
  FR = 'FR',
  EN = 'EN'
}

export interface Project {
  id: number;
  title: string;
  category: 'interior' | '3d' | 'civil' | 'concept';
  image: string;
  location: string;
  typeBadge: string;
}

export interface Service {
  id: number;
  title: string;
  description: string;
  iconName: string;
  features?: string[];
}

export interface TimelineItem {
  step: string;
  title: string;
  description: string;
}
