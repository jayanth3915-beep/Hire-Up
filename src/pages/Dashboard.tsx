import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Layout } from '@/components/Layout';
import { useAuth } from '@/contexts/AuthContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { ApplicationStatusBadge } from '@/components/ApplicationStatusBadge';
import { JobCard } from '@/components/JobCard';
import { applicationService } from '@/services/applicationService';
import { jobService } from '@/services/jobService';
import { Application, Job } from '@/types';
import { Briefcase, FileText, CheckCircle, XCircle, User, ArrowRight } from 'lucide-react';

export default function Dashboard() {
  const { user } = useAuth();
  const [applications, setApplications] = useState<Application[]>([]);
  const [recommended, setRecommended] = useState<Job[]>([]);

  useEffect(() => {
    applicationService.getMyApplications().then(setApplications);
    if (user?.skills.length) {
      setRecommended(jobService.getRecommendedJobs(user.skills, 4));
    }
  }, [user]);

  const stats = [
    { label: 'Total Applications', value: applications.length, icon: FileText, color: 'bg-primary/10 text-primary' },
    { label: 'Shortlisted', value: applications.filter(a => a.status === 'shortlisted').length, icon: CheckCircle, color: 'bg-accent/10 text-accent' },
    { label: 'Accepted', value: applications.filter(a => a.status === 'accepted').length, icon: Briefcase, color: 'bg-secondary/10 text-secondary' },
    { label: 'Rejected', value: applications.filter(a => a.status === 'rejected').length, icon: XCircle, color: 'bg-destructive/10 text-destructive' },
  ];

  return (
    <Layout>
      <div className="mx-auto max-w-6xl px-4 py-8">
        {/* Profile Summary */}
        <div className="mb-8 rounded-xl border bg-card p-6">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary text-xl font-bold text-primary-foreground">
              {user?.name?.[0] || <User className="h-6 w-6" />}
            </div>
            <div>
              <h1 className="text-2xl font-bold text-foreground">{user?.name}</h1>
              <p className="text-muted-foreground">{user?.email} · {user?.role?.replace('_', ' ')}</p>
              {user?.skills.length ? (
                <div className="mt-1 flex flex-wrap gap-1">
                  {user.skills.slice(0, 5).map(s => (
                    <span key={s} className="rounded bg-muted px-2 py-0.5 text-xs text-muted-foreground">{s}</span>
                  ))}
                </div>
              ) : null}
            </div>
            <div className="ml-auto flex gap-2">
              <Link to="/profile"><Button variant="outline" size="sm">Edit Profile</Button></Link>
              <Link to="/jobs"><Button size="sm" className="gap-1">Browse Jobs <ArrowRight className="h-3 w-3" /></Button></Link>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map(s => (
            <Card key={s.label}>
              <CardContent className="flex items-center gap-4 p-5">
                <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${s.color}`}>
                  <s.icon className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-foreground">{s.value}</div>
                  <div className="text-sm text-muted-foreground">{s.label}</div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Applications Table */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>My Applications</CardTitle>
          </CardHeader>
          <CardContent>
            {applications.length === 0 ? (
              <div className="py-10 text-center">
                <div className="text-4xl mb-3">📋</div>
                <p className="text-muted-foreground">No applications yet.</p>
                <Link to="/jobs"><Button className="mt-3" size="sm">Start Applying</Button></Link>
              </div>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Job</TableHead>
                    <TableHead>Company</TableHead>
                    <TableHead>Applied</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {applications.map(app => (
                    <TableRow key={app._id}>
                      <TableCell>
                        <Link to={`/jobs/${app.jobId}`} className="font-medium text-foreground hover:text-primary">
                          {app.job?.title || 'Unknown'}
                        </Link>
                      </TableCell>
                      <TableCell className="text-muted-foreground">{app.job?.company || 'N/A'}</TableCell>
                      <TableCell className="text-muted-foreground">{new Date(app.appliedAt).toLocaleDateString()}</TableCell>
                      <TableCell><ApplicationStatusBadge status={app.status} /></TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>

        {/* Recommended */}
        {recommended.length > 0 && (
          <div>
            <h2 className="mb-4 text-2xl font-bold text-foreground">Recommended for You</h2>
            <div className="grid gap-4 md:grid-cols-2">
              {recommended.map(job => <JobCard key={job._id} job={job} />)}
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
}
