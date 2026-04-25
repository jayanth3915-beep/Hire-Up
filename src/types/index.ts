export type UserRole = 'student' | 'job_seeker' | 'admin';

export interface User {
  _id: string;
  name: string;
  email: string;
  role: UserRole;
  skills: string[];
  education: Education[];
  experience: Experience[];
  resumeUrl?: string;
  createdAt: string;
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  field: string;
  startYear: number;
  endYear?: number;
}

export interface Experience {
  id: string;
  company: string;
  title: string;
  description: string;
  startDate: string;
  endDate?: string;
  current: boolean;
}

export type JobType = 'full-time' | 'part-time' | 'internship' | 'contract' | 'remote';
export type ExperienceLevel = 'entry' | 'mid' | 'senior' | 'lead';

export interface Job {
  _id: string;
  title: string;
  company: string;
  location: string;
  type: JobType;
  experienceLevel: ExperienceLevel;
  salary?: { min: number; max: number; currency: string };
  description: string;
  requirements: string[];
  skills: string[];
  postedBy: string;
  postedAt: string;
  externalUrl?: string;
  isActive: boolean;
  category: string;
}

export type ApplicationStatus = 'applied' | 'shortlisted' | 'rejected' | 'accepted';

export interface Application {
  _id: string;
  userId: string;
  jobId: string;
  job?: Job;
  resumeUrl: string;
  coverLetter?: string;
  status: ApplicationStatus;
  appliedAt: string;
  updatedAt: string;
}

export interface AuthResponse {
  token: string;
  user: User;
}

export interface JobFilters {
  search?: string;
  location?: string;
  type?: JobType;
  experienceLevel?: ExperienceLevel;
  skills?: string[];
  category?: string;
  page?: number;
  limit?: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  totalPages: number;
}
