export interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  type: 'Full-time' | 'Part-time' | 'Contract' | 'Remote';
  salary?: string;
  description: string;
  requirements: string[];
  responsibilities: string[];
  postedDate: string;
  applyLink: string;
  logo?: string;
  category: string;
}

export interface JobSearchParams {
  keyword?: string;
  location?: string;
  type?: string;
  company?: string;
}

export interface DashboardFilters {
  timeRange?: 'week' | 'month' | 'year' | 'all';
  company?: string;
  roleType?: string;
}

