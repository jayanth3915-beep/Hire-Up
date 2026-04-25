import api from './api';
import { Job, JobFilters, PaginatedResponse } from '@/types';
import { mockJobs } from '@/data/mockData';

const USE_MOCK = false; // Toggle when backend is connected

function filterJobs(jobs: Job[], filters: JobFilters): PaginatedResponse<Job> {
  let filtered = [...jobs];

  if (filters.search) {
    const q = filters.search.toLowerCase();
    filtered = filtered.filter(j =>
      j.title.toLowerCase().includes(q) ||
      j.company.toLowerCase().includes(q) ||
      j.skills.some(s => s.toLowerCase().includes(q))
    );
  }
  if (filters.location) {
    filtered = filtered.filter(j => j.location.toLowerCase().includes(filters.location!.toLowerCase()));
  }
  if (filters.type) {
    filtered = filtered.filter(j => j.type === filters.type);
  }
  if (filters.experienceLevel) {
    filtered = filtered.filter(j => j.experienceLevel === filters.experienceLevel);
  }
  if (filters.category) {
    filtered = filtered.filter(j => j.category === filters.category);
  }
  if (filters.skills?.length) {
    filtered = filtered.filter(j =>
      filters.skills!.some(s => j.skills.map(sk => sk.toLowerCase()).includes(s.toLowerCase()))
    );
  }

  const page = filters.page || 1;
  const limit = filters.limit || 9;
  const start = (page - 1) * limit;

  return {
    data: filtered.slice(start, start + limit),
    total: filtered.length,
    page,
    totalPages: Math.ceil(filtered.length / limit),
  };
}

export const jobService = {
  async getJobs(filters: JobFilters = {}): Promise<PaginatedResponse<Job>> {
    if (USE_MOCK) return filterJobs(mockJobs, filters);
    const { data } = await api.get('/jobs', { params: filters });
    return data;
  },

  async getJobById(id: string): Promise<Job | undefined> {
    if (USE_MOCK) return mockJobs.find(j => j._id === id);
    const { data } = await api.get(`/jobs/${id}`);
    return data;
  },

  async createJob(job: Partial<Job>): Promise<Job> {
    if (USE_MOCK) {
      const newJob = { ...job, _id: 'job_' + Date.now(), postedAt: new Date().toISOString(), isActive: true } as Job;
      mockJobs.unshift(newJob);
      return newJob;
    }
    const { data } = await api.post('/jobs', job);
    return data;
  },

  async updateJob(id: string, updates: Partial<Job>): Promise<Job> {
    if (USE_MOCK) {
      const idx = mockJobs.findIndex(j => j._id === id);
      if (idx !== -1) mockJobs[idx] = { ...mockJobs[idx], ...updates };
      return mockJobs[idx];
    }
    const { data } = await api.put(`/jobs/${id}`, updates);
    return data;
  },

  async deleteJob(id: string): Promise<void> {
    if (USE_MOCK) {
      const idx = mockJobs.findIndex(j => j._id === id);
      if (idx !== -1) mockJobs.splice(idx, 1);
      return;
    }
    await api.delete(`/jobs/${id}`);
  },

  getRecommendedJobs(userSkills: string[], limit = 6): Job[] {
    return mockJobs
      .map(job => ({
        job,
        score: job.skills.filter(s => userSkills.map(us => us.toLowerCase()).includes(s.toLowerCase())).length,
      }))
      .filter(item => item.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, limit)
      .map(item => item.job);
  },
};
