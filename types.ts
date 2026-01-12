
export enum UserRole {
  FRANCHISE_DIRECTOR = 'Franchise Director',
  ADMIN = 'Admin',
  SITE_ENGINEER = 'Site Engineer',
  MARKETING_EXECUTIVE = 'Marketing Executive'
}

export interface TrainingVideo {
  id: string;
  title: string;
  description: string;
  duration: string;
  thumbnail: string;
  category: string;
  role: UserRole;
}

export interface User {
  name: string;
  role: UserRole;
  avatar: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
