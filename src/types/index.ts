export interface User {
  id: string;
  email: string;
  name: string;
  createdAt: string;
}

export interface PersonalDetails {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  website?: string;
  linkedin?: string;
  github?: string;
  summary: string;
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  field: string;
  startDate: string;
  endDate: string;
  gpa?: string;
  description?: string;
}

export interface Experience {
  id: string;
  company: string;
  position: string;
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
  description: string;
}

export interface Skill {
  id: string;
  name: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert';
  category: string;
}

export interface Resume {
  id: string;
  userId: string;
  title: string;
  personalDetails: PersonalDetails;
  education: Education[];
  experience: Experience[];
  skills: Skill[];
  createdAt: string;
  updatedAt: string;
  template: 'modern' | 'classic' | 'minimal' | 'creative' | 'corporate' | 'tech' | 'elegant';
  isPublic: boolean;
}

export interface AuthState {
  isAuthenticated: boolean;
  user: User | null;
  token: string | null;
}
