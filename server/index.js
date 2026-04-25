import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

const PORT = process.env.PORT || 5000;

// In-memory storage
let jobs = [
  {
    _id: 'job1',
    title: 'Frontend Developer',
    company: 'Google',
    location: 'Mumbai, India',
    type: 'full-time',
    experienceLevel: 'mid',
    salary: { min: 800000, max: 1200000, currency: 'INR' },
    description: 'We are looking for a talented Frontend Developer to join our team. You will work on cutting-edge projects.',
    requirements: ['3+ years of experience', 'Strong JavaScript & React skills', 'Bachelor\'s in CS'],
    skills: ['React', 'TypeScript', 'Tailwind CSS'],
    postedBy: 'u2',
    postedAt: new Date().toISOString(),
    isActive: true,
    category: 'Engineering',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    _id: 'job2',
    title: 'Backend Engineer',
    company: 'Microsoft',
    location: 'Bangalore, India',
    type: 'full-time',
    experienceLevel: 'senior',
    salary: { min: 1200000, max: 1800000, currency: 'INR' },
    description: 'Build scalable backend systems for millions of users worldwide.',
    requirements: ['5+ years experience', 'Node.js & AWS', 'System design knowledge'],
    skills: ['Node.js', 'Python', 'AWS', 'PostgreSQL'],
    postedBy: 'u2',
    postedAt: new Date().toISOString(),
    isActive: true,
    category: 'Engineering',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
];

let applications = [
  {
    _id: 'app1',
    userId: 'u1',
    jobId: 'job1',
    resumeUrl: '/resume.pdf',
    coverLetter: 'I am interested in this role.',
    status: 'applied',
    appliedAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    createdAt: new Date(),
  },
];

// Helper to get userId from header
function getUserId(req) {
  return req.header('x-user-id') || 'u1';
}

// Helper to generate ID
function generateId() {
  return 'id_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
}

// ===== Jobs API =====
app.get('/api/jobs', (req, res) => {
  try {
    let filtered = [...jobs];

    if (req.query.search) {
      const q = req.query.search.toLowerCase();
      filtered = filtered.filter(j =>
        j.title.toLowerCase().includes(q) ||
        j.company.toLowerCase().includes(q) ||
        j.skills.some(s => s.toLowerCase().includes(q))
      );
    }

    if (req.query.location) {
      filtered = filtered.filter(j =>
        j.location.toLowerCase().includes(req.query.location.toLowerCase())
      );
    }

    if (req.query.type) {
      filtered = filtered.filter(j => j.type === req.query.type);
    }

    if (req.query.experienceLevel) {
      filtered = filtered.filter(j => j.experienceLevel === req.query.experienceLevel);
    }

    if (req.query.category) {
      filtered = filtered.filter(j => j.category === req.query.category);
    }

    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 9;
    const start = (page - 1) * limit;

    res.json({
      data: filtered.slice(start, start + limit),
      total: filtered.length,
      page,
      totalPages: Math.ceil(filtered.length / limit),
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to fetch jobs' });
  }
});

app.get('/api/jobs/:id', (req, res) => {
  try {
    const job = jobs.find(j => j._id === req.params.id);
    if (!job) return res.status(404).json({ message: 'Job not found' });
    res.json(job);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to fetch job' });
  }
});

app.post('/api/jobs', (req, res) => {
  try {
    const newJob = {
      _id: generateId(),
      ...req.body,
      postedBy: getUserId(req),
      postedAt: new Date().toISOString(),
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    jobs.unshift(newJob);
    res.status(201).json(newJob);
  } catch (err) {
    console.error(err);
    res.status(400).json({ message: 'Failed to create job' });
  }
});

app.put('/api/jobs/:id', (req, res) => {
  try {
    const idx = jobs.findIndex(j => j._id === req.params.id);
    if (idx === -1) return res.status(404).json({ message: 'Job not found' });
    jobs[idx] = { ...jobs[idx], ...req.body, updatedAt: new Date() };
    res.json(jobs[idx]);
  } catch (err) {
    console.error(err);
    res.status(400).json({ message: 'Failed to update job' });
  }
});

app.delete('/api/jobs/:id', (req, res) => {
  try {
    const idx = jobs.findIndex(j => j._id === req.params.id);
    if (idx === -1) return res.status(404).json({ message: 'Job not found' });
    jobs.splice(idx, 1);
    res.status(204).end();
  } catch (err) {
    console.error(err);
    res.status(400).json({ message: 'Failed to delete job' });
  }
});

// ===== Applications API =====
app.get('/api/applications', (_req, res) => {
  try {
    const result = applications.map(app => ({
      ...app,
      job: jobs.find(j => j._id === app.jobId),
    }));
    res.json(result);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to fetch applications' });
  }
});

app.get('/api/applications/me', (req, res) => {
  try {
    const userId = getUserId(req);
    const result = applications
      .filter(app => app.userId === userId)
      .map(app => ({
        ...app,
        job: jobs.find(j => j._id === app.jobId),
      }));
    res.json(result);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to fetch my applications' });
  }
});

app.post('/api/applications', (req, res) => {
  try {
    const userId = getUserId(req);
    const { jobId, resumeUrl, coverLetter } = req.body;
    const newApp = {
      _id: generateId(),
      userId,
      jobId,
      resumeUrl,
      coverLetter,
      status: 'applied',
      appliedAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      createdAt: new Date(),
    };
    applications.push(newApp);
    const result = { ...newApp, job: jobs.find(j => j._id === jobId) };
    res.status(201).json(result);
  } catch (err) {
    console.error(err);
    res.status(400).json({ message: 'Failed to create application' });
  }
});

app.put('/api/applications/:id/status', (req, res) => {
  try {
    const { status } = req.body;
    const idx = applications.findIndex(app => app._id === req.params.id);
    if (idx === -1) return res.status(404).json({ message: 'Application not found' });
    applications[idx] = { ...applications[idx], status, updatedAt: new Date().toISOString() };
    const result = { ...applications[idx], job: jobs.find(j => j._id === applications[idx].jobId) };
    res.json(result);
  } catch (err) {
    console.error(err);
    res.status(400).json({ message: 'Failed to update application status' });
  }
});

// ===== Health Check =====
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', message: 'Express API running (in-memory storage)' });
});

app.listen(PORT, () => {
  console.log(`🚀 Express API server listening on http://localhost:${PORT}`);
  console.log(`📝 Using in-memory storage (no database)`);
});
