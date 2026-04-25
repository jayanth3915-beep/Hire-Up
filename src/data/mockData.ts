import { Job, Application, User } from '@/types';

export const mockUser: User = {
  _id: 'u1',
  name: 'Alex Johnson',
  email: 'alex@example.com',
  role: 'student',
  skills: ['React', 'TypeScript', 'Node.js', 'Python', 'SQL'],
  education: [
    { id: 'e1', institution: 'MIT', degree: 'Bachelor', field: 'Computer Science', startYear: 2020, endYear: 2024 },
  ],
  experience: [
    { id: 'exp1', company: 'Google', title: 'Software Intern', description: 'Worked on internal tools using React and Go.', startDate: '2023-06-01', endDate: '2023-08-31', current: false },
  ],
  resumeUrl: '/resume.pdf',
  createdAt: '2024-01-15T00:00:00Z',
};

export const mockAdminUser: User = {
  _id: 'u2',
  name: 'Admin User',
  email: 'admin@hireup.com',
  role: 'admin',
  skills: [],
  education: [],
  experience: [],
  createdAt: '2024-01-01T00:00:00Z',
};

const companies = ['Google', 'Apple', 'Microsoft', 'Amazon', 'Meta', 'Netflix', 'Spotify', 'Stripe', 'Figma', 'Notion', 'Vercel', 'GitHub', 'Shopify', 'Airbnb', 'Uber', 'Tesla', 'Adobe', 'Salesforce', 'Twitter', 'Slack'];
const locations = ['San Francisco, CA', 'New York, NY', 'Seattle, WA', 'Austin, TX', 'Remote', 'London, UK', 'Berlin, DE', 'Toronto, CA', 'Singapore', 'Sydney, AU'];
const categories = ['Engineering', 'Design', 'Product', 'Data Science', 'Marketing', 'Sales', 'Operations', 'Finance'];
const jobTypes: Job['type'][] = ['full-time', 'part-time', 'internship', 'contract', 'remote'];
const levels: Job['experienceLevel'][] = ['entry', 'mid', 'senior', 'lead'];

const jobTitles = [
  'Frontend Developer', 'Backend Engineer', 'Full Stack Developer', 'UI/UX Designer',
  'Data Scientist', 'Product Manager', 'DevOps Engineer', 'Mobile Developer',
  'Machine Learning Engineer', 'Cloud Architect', 'QA Engineer', 'Technical Writer',
  'Security Engineer', 'Blockchain Developer', 'AI Research Scientist',
  'Marketing Analyst', 'Growth Engineer', 'Site Reliability Engineer',
  'Database Administrator', 'Systems Engineer', 'React Developer', 'Python Developer',
  'Java Developer', 'Go Engineer',
];

const skillSets: Record<string, string[]> = {
  Engineering: ['React', 'TypeScript', 'Node.js', 'Python', 'Go', 'Docker', 'AWS', 'PostgreSQL', 'MongoDB', 'GraphQL', 'Kubernetes', 'Redis'],
  Design: ['Figma', 'Sketch', 'Adobe XD', 'CSS', 'Tailwind', 'UI Design', 'Prototyping', 'User Research'],
  'Data Science': ['Python', 'R', 'SQL', 'TensorFlow', 'PyTorch', 'Pandas', 'Spark', 'Tableau'],
  Product: ['Agile', 'Jira', 'Analytics', 'Strategy', 'User Research', 'A/B Testing'],
  Marketing: ['SEO', 'Google Analytics', 'Content Strategy', 'Social Media', 'Email Marketing'],
};

function randomFrom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function randomSubset<T>(arr: T[], min: number, max: number): T[] {
  const count = min + Math.floor(Math.random() * (max - min + 1));
  const shuffled = [...arr].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
}

function generateJobs(): Job[] {
  return jobTitles.map((title, i) => {
    const category = randomFrom(categories);
    const skills = skillSets[category] || skillSets.Engineering;
    return {
      _id: `job${i + 1}`,
      title,
      company: companies[i % companies.length],
      location: randomFrom(locations),
      type: randomFrom(jobTypes),
      experienceLevel: randomFrom(levels),
      salary: { min: 60000 + Math.floor(Math.random() * 100000), max: 120000 + Math.floor(Math.random() * 80000), currency: 'USD' },
      description: `We are looking for a talented ${title} to join our team at ${companies[i % companies.length]}. You will work on cutting-edge projects, collaborate with brilliant engineers, and make a real impact on millions of users worldwide. This is an exciting opportunity to grow your career and work with modern technologies.`,
      requirements: [
        `${2 + Math.floor(Math.random() * 5)}+ years of experience in relevant field`,
        'Strong problem-solving and communication skills',
        'Experience with agile development methodologies',
        `Proficiency in ${randomSubset(skills, 2, 3).join(', ')}`,
        'Bachelor\'s degree in Computer Science or equivalent experience',
      ],
      skills: randomSubset(skills, 3, 6),
      postedBy: 'u2',
      postedAt: new Date(Date.now() - Math.floor(Math.random() * 30) * 86400000).toISOString(),
      isActive: true,
      category,
    };
  });
}

export const mockJobs: Job[] = generateJobs();

export const mockApplications: Application[] = [
  { _id: 'app1', userId: 'u1', jobId: 'job1', job: mockJobs[0], resumeUrl: '/resume.pdf', status: 'applied', appliedAt: '2024-03-01T00:00:00Z', updatedAt: '2024-03-01T00:00:00Z' },
  { _id: 'app2', userId: 'u1', jobId: 'job3', job: mockJobs[2], resumeUrl: '/resume.pdf', status: 'shortlisted', appliedAt: '2024-02-20T00:00:00Z', updatedAt: '2024-03-05T00:00:00Z' },
  { _id: 'app3', userId: 'u1', jobId: 'job5', job: mockJobs[4], resumeUrl: '/resume.pdf', status: 'rejected', appliedAt: '2024-02-10T00:00:00Z', updatedAt: '2024-02-28T00:00:00Z' },
  { _id: 'app4', userId: 'u1', jobId: 'job8', job: mockJobs[7], resumeUrl: '/resume.pdf', status: 'accepted', appliedAt: '2024-01-15T00:00:00Z', updatedAt: '2024-03-10T00:00:00Z' },
];

export const mockUsers: User[] = [
  mockUser,
  mockAdminUser,
  { _id: 'u3', name: 'Sarah Chen', email: 'sarah@example.com', role: 'job_seeker', skills: ['Python', 'Data Analysis', 'SQL'], education: [], experience: [], createdAt: '2024-02-01T00:00:00Z' },
  { _id: 'u4', name: 'James Wilson', email: 'james@example.com', role: 'student', skills: ['Java', 'Spring Boot', 'AWS'], education: [], experience: [], createdAt: '2024-02-15T00:00:00Z' },
];
