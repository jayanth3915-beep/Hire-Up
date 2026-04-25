import api from './api';
import { Application, ApplicationStatus } from '@/types';
import { mockApplications, mockJobs } from '@/data/mockData';

const USE_MOCK = false;

export const applicationService = {
  async getMyApplications(): Promise<Application[]> {
    if (USE_MOCK) return [...mockApplications];
    const { data } = await api.get('/applications/me');
    return data;
  },

  async getAllApplications(): Promise<Application[]> {
    if (USE_MOCK) return [...mockApplications];
    const { data } = await api.get('/applications');
    return data;
  },

  async apply(jobId: string, resumeUrl: string, coverLetter?: string, userId?: string): Promise<Application> {
    if (USE_MOCK) {
      const job = mockJobs.find(j => j._id === jobId);
      const app: Application = {
        _id: 'app_' + Date.now(),
        userId: userId || 'u1',
        jobId,
        job,
        resumeUrl,
        coverLetter,
        status: 'applied',
        appliedAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      mockApplications.push(app);
      return app;
    }
    const { data } = await api.post('/applications', { jobId, resumeUrl, coverLetter });
    return data;
  },

  async updateStatus(appId: string, status: ApplicationStatus): Promise<Application> {
    if (USE_MOCK) {
      const app = mockApplications.find(a => a._id === appId);
      if (app) {
        app.status = status;
        app.updatedAt = new Date().toISOString();
      }
      return app!;
    }
    const { data } = await api.put(`/applications/${appId}/status`, { status });
    return data;
  },
};
