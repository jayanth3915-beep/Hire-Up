import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Layout } from '@/components/Layout';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { JobCard } from '@/components/JobCard';
import { jobService } from '@/services/jobService';
import { applicationService } from '@/services/applicationService';
import { useAuth } from '@/contexts/AuthContext';
import { Job } from '@/types';
import { toast } from '@/hooks/use-toast';
import { MapPin, Briefcase, DollarSign, Clock, ExternalLink, ArrowLeft, Send } from 'lucide-react';

export default function JobDetails() {
  const { id } = useParams<{ id: string }>();
  const { isAuthenticated, user } = useAuth();
  const navigate = useNavigate();
  const [job, setJob] = useState<Job | null>(null);
  const [loading, setLoading] = useState(true);
  const [applyOpen, setApplyOpen] = useState(false);
  const [coverLetter, setCoverLetter] = useState('');
  const [applying, setApplying] = useState(false);
  const [relatedJobs, setRelatedJobs] = useState<Job[]>([]);

  useEffect(() => {
    (async () => {
      setLoading(true);
      const found = await jobService.getJobById(id!);
      setJob(found || null);
      if (found) {
        const related = jobService.getRecommendedJobs(found.skills, 3).filter(j => j._id !== found._id);
        setRelatedJobs(related.slice(0, 3));
      }
      setLoading(false);
    })();
  }, [id]);

  const handleApply = async () => {
    if (!job || !user) return;

    const missing: string[] = [];
    if (!user.name?.trim()) missing.push('name');
    if (!user.skills?.length) missing.push('at least one skill');
    if (!user.resumeUrl) missing.push('resume');

    if (missing.length) {
      toast({
        title: 'Complete your profile',
        description: `Please add: ${missing.join(', ')} before applying.`,
        variant: 'destructive',
      });
      navigate('/profile');
      return;
    }

    setApplying(true);
    try {
      await applicationService.apply(job._id, user.resumeUrl || '/resume.pdf', coverLetter, user._id);
      toast({ title: 'Application submitted!', description: `You applied to ${job.title} at ${job.company}.` });
      setApplyOpen(false);
      setCoverLetter('');
    } catch {
      toast({ title: 'Error', description: 'Failed to submit application.', variant: 'destructive' });
    } finally {
      setApplying(false);
    }
  };

  if (loading) {
    return (
      <Layout>
        <div className="mx-auto max-w-4xl px-4 py-8">
          <Skeleton className="mb-4 h-8 w-64" />
          <Skeleton className="mb-2 h-6 w-48" />
          <Skeleton className="mb-8 h-4 w-96" />
          <Skeleton className="h-64 w-full" />
        </div>
      </Layout>
    );
  }

  if (!job) {
    return (
      <Layout>
        <div className="flex flex-col items-center justify-center px-4 py-20 text-center">
          <div className="text-6xl mb-4">🚫</div>
          <h2 className="text-2xl font-bold text-foreground">Job Not Found</h2>
          <p className="mt-2 text-muted-foreground">This job posting may have been removed.</p>
          <Link to="/jobs"><Button className="mt-4">Browse Jobs</Button></Link>
        </div>
      </Layout>
    );
  }

  const formatSalary = () => {
    if (!job.salary) return 'Competitive';
    return `$${(job.salary.min / 1000).toFixed(0)}k - $${(job.salary.max / 1000).toFixed(0)}k ${job.salary.currency}`;
  };

  return (
    <Layout>
      <div className="mx-auto max-w-4xl px-4 py-8">
        <Link to="/jobs" className="mb-6 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-4 w-4" /> Back to Jobs
        </Link>

        {/* Header */}
        <div className="mb-8 rounded-xl border bg-card p-6" style={{ borderLeft: '4px solid hsl(var(--primary))' }}>
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20">
                  {job.type.replace('-', ' ')}
                </Badge>
                <Badge variant="outline">{job.experienceLevel}</Badge>
                <Badge variant="outline">{job.category}</Badge>
              </div>
              <h1 className="text-3xl font-bold text-foreground">{job.title}</h1>
              <p className="mt-1 text-lg text-muted-foreground">{job.company}</p>
            </div>
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary text-2xl font-bold">
              {job.company[0]}
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-4 text-sm text-muted-foreground">
            <span className="flex items-center gap-1"><MapPin className="h-4 w-4" />{job.location}</span>
            <span className="flex items-center gap-1"><Briefcase className="h-4 w-4" />{job.experienceLevel} level</span>
            <span className="flex items-center gap-1"><DollarSign className="h-4 w-4" />{formatSalary()}</span>
            <span className="flex items-center gap-1"><Clock className="h-4 w-4" />Posted {new Date(job.postedAt).toLocaleDateString()}</span>
          </div>

          <div className="mt-6 flex gap-3">
            {isAuthenticated ? (
              <Button size="lg" className="gap-2" onClick={() => setApplyOpen(true)}>
                <Send className="h-4 w-4" /> Apply Now
              </Button>
            ) : (
              <Link to="/login"><Button size="lg" className="gap-2"><Send className="h-4 w-4" /> Login to Apply</Button></Link>
            )}
            {job.externalUrl && (
              <a href={job.externalUrl} target="_blank" rel="noopener noreferrer">
                <Button variant="outline" size="lg" className="gap-2">
                  <ExternalLink className="h-4 w-4" /> Apply Externally
                </Button>
              </a>
            )}
          </div>
        </div>

        {/* Description */}
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardContent className="p-6">
                <h2 className="mb-4 text-xl font-semibold">About this Role</h2>
                <p className="text-muted-foreground leading-relaxed">{job.description}</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <h2 className="mb-4 text-xl font-semibold">Requirements</h2>
                <ul className="space-y-2">
                  {job.requirements.map((req, i) => (
                    <li key={i} className="flex items-start gap-2 text-muted-foreground">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                      {req}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card>
              <CardContent className="p-6">
                <h3 className="mb-3 text-lg font-semibold">Required Skills</h3>
                <div className="flex flex-wrap gap-2">
                  {job.skills.map(skill => (
                    <Badge key={skill} variant="secondary">{skill}</Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Related Jobs */}
        {relatedJobs.length > 0 && (
          <div className="mt-12">
            <h2 className="mb-6 text-2xl font-bold text-foreground">Similar Jobs</h2>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {relatedJobs.map(j => <JobCard key={j._id} job={j} />)}
            </div>
          </div>
        )}
      </div>

      {/* Apply Modal */}
      <Dialog open={applyOpen} onOpenChange={setApplyOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Apply to {job.title}</DialogTitle>
            <DialogDescription>at {job.company}</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label>Resume</Label>
              <Input type="file" accept=".pdf" className="mt-1" />
              <p className="mt-1 text-xs text-muted-foreground">PDF files only. Max 5MB.</p>
            </div>
            <div>
              <Label>Cover Letter (optional)</Label>
              <Textarea
                value={coverLetter}
                onChange={e => setCoverLetter(e.target.value)}
                placeholder="Tell us why you're a great fit..."
                rows={4}
                className="mt-1"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setApplyOpen(false)}>Cancel</Button>
            <Button onClick={handleApply} disabled={applying}>
              {applying ? 'Submitting...' : 'Submit Application'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </Layout>
  );
}
