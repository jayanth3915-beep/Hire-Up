import mongoose from 'mongoose';

const JobSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    company: { type: String, required: true },
    location: { type: String, required: true },
    type: { type: String, enum: ['full-time', 'part-time', 'internship', 'contract', 'remote'], required: true },
    experienceLevel: { type: String, enum: ['entry', 'mid', 'senior', 'lead'], required: true },
    salary: {
      min: Number,
      max: Number,
      currency: { type: String, default: 'INR' },
    },
    description: { type: String, required: true },
    requirements: [{ type: String }],
    skills: [{ type: String }],
    postedBy: { type: String },
    postedAt: { type: Date, default: Date.now },
    externalUrl: { type: String },
    isActive: { type: Boolean, default: true },
    category: { type: String, default: 'Engineering' },
  },
  { timestamps: true }
);

const ApplicationSchema = new mongoose.Schema(
  {
    userId: { type: String, required: true },
    jobId: { type: mongoose.Schema.Types.ObjectId, ref: 'Job', required: true },
    resumeUrl: { type: String, required: true },
    coverLetter: { type: String },
    status: {
      type: String,
      enum: ['applied', 'shortlisted', 'rejected', 'accepted'],
      default: 'applied',
    },
    appliedAt: { type: Date, default: Date.now },
    updatedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

export const Job = mongoose.model('Job', JobSchema);
export const Application = mongoose.model('Application', ApplicationSchema);
