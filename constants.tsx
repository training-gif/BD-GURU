
import React from 'react';
import { UserRole, TrainingVideo } from './types';
import { Briefcase, ShieldCheck, HardHat, TrendingUp } from 'lucide-react';

export const ROLE_CONFIG = {
  [UserRole.FRANCHISE_DIRECTOR]: {
    icon: <Briefcase className="w-8 h-8" />,
    color: 'bg-brand',
    hoverColor: 'hover:bg-orange-700',
    borderColor: 'border-orange-200',
    description: 'Oversee regional growth and high-level strategy.',
    motto: 'Leading with Vision and Strategy'
  },
  [UserRole.ADMIN]: {
    icon: <ShieldCheck className="w-8 h-8" />,
    color: 'bg-brand',
    hoverColor: 'hover:bg-orange-700',
    borderColor: 'border-orange-200',
    description: 'Master operational efficiency and compliance.',
    motto: 'Precision in Management'
  },
  [UserRole.SITE_ENGINEER]: {
    icon: <HardHat className="w-8 h-8" />,
    color: 'bg-brand',
    hoverColor: 'hover:bg-orange-700',
    borderColor: 'border-orange-200',
    description: 'Technical excellence and safety protocols.',
    motto: 'Engineering the Future Safely'
  },
  [UserRole.MARKETING_EXECUTIVE]: {
    icon: <TrendingUp className="w-8 h-8" />,
    color: 'bg-brand',
    hoverColor: 'hover:bg-orange-700',
    borderColor: 'border-orange-200',
    description: 'Brand building and digital presence.',
    motto: 'Innovative Growth and Branding'
  }
};

export const MOCK_VIDEOS: TrainingVideo[] = [
  // Franchise Director
  {
    id: 'fd1',
    role: UserRole.FRANCHISE_DIRECTOR,
    title: 'Strategic Scaling for 2024',
    description: 'Learn the core principles of scaling your franchise model while maintaining brand integrity.',
    duration: '15:20',
    thumbnail: 'https://picsum.photos/seed/fd1/400/225',
    category: 'Strategy'
  },
  {
    id: 'fd2',
    role: UserRole.FRANCHISE_DIRECTOR,
    title: 'Financial Oversight & P&L',
    description: 'Deep dive into reading financial statements and optimizing regional profitability.',
    duration: '22:45',
    thumbnail: 'https://picsum.photos/seed/fd2/400/225',
    category: 'Finance'
  },
  // Admin
  {
    id: 'adm1',
    role: UserRole.ADMIN,
    title: 'Advanced CRM Mastery',
    description: 'Getting the most out of our customer relationship management software.',
    duration: '12:10',
    thumbnail: 'https://picsum.photos/seed/adm1/400/225',
    category: 'Operations'
  },
  {
    id: 'adm2',
    role: UserRole.ADMIN,
    title: 'Compliance & Safety Records',
    description: 'Essential guidelines for maintaining perfect safety documentation.',
    duration: '08:50',
    thumbnail: 'https://picsum.photos/seed/adm2/400/225',
    category: 'Compliance'
  },
  // Site Engineer
  {
    id: 'se1',
    role: UserRole.SITE_ENGINEER,
    title: 'On-site Safety Protocols',
    description: 'Vital safety checks every engineer must perform before project commencement.',
    duration: '18:30',
    thumbnail: 'https://picsum.photos/seed/se1/400/225',
    category: 'Safety'
  },
  {
    id: 'se2',
    role: UserRole.SITE_ENGINEER,
    title: 'Blueprints Interpretation',
    description: 'Advanced techniques for reading complex architectural drawings.',
    duration: '25:15',
    thumbnail: 'https://picsum.photos/seed/se2/400/225',
    category: 'Technical'
  },
  // Marketing
  {
    id: 'mkt1',
    role: UserRole.MARKETING_EXECUTIVE,
    title: 'Digital Campaign Essentials',
    description: 'Setting up high-conversion social media ads for local branches.',
    duration: '14:20',
    thumbnail: 'https://picsum.photos/seed/mkt1/400/225',
    category: 'Digital'
  },
  {
    id: 'mkt2',
    role: UserRole.MARKETING_EXECUTIVE,
    title: 'Brand Voice & Guidelines',
    description: 'Consistent communication across all touchpoints.',
    duration: '10:05',
    thumbnail: 'https://picsum.photos/seed/mkt2/400/225',
    category: 'Branding'
  }
];
