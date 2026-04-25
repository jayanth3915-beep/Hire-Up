import { useState, useEffect } from 'react';
import { Layout } from '@/components/Layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { ApplicationStatusBadge } from '@/components/ApplicationStatusBadge';
import { Badge } from '@/components/ui/badge';
import { jobService } from '@/services/jobService';
import { applicationService } from '@/services/applicationService';
import { toast } from '@/hooks/use-toast';
import { Job, Application, ApplicationStatus, JobType, ExperienceLevel } from '@/types';
import { mockUsers, mockJobs } from '@/data/mockData';
import { Plus, Pencil, Trash2, Users, Briefcase, FileText } from 'lucide-react';

const emptyJob: Partial<Job> = {
  title: '', company: '', location: '', type: 'full-time', experienceLevel: 'entry',
  description: '', requirements: [], skills: [], category: 'Engineering',
};

export default function Admin() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [applications, setApplications] = useState<Application[]>([]);
  const [editJob, setEditJob] = useState<Partial<Job> | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [skillInput, setSkillInput] = useState('');
  const [reqInput, setReqInput] = useState('');

  useEffect(() => {
    setJobs([...mockJobs]);
    applicationService.getAllApplications().then(setApplications);
  }, []);

  const openNew = () => { setEditJob({ ...emptyJob }); setIsNew(true); };
  const openEdit = (job: Job) => { setEditJob({ ...job }); setIsNew(false); };

  const handleSaveJob = async () => {
    if (!editJob?.title || !editJob?.company) {
      toast({ title: 'Missing fields', description: 'Title and company are required.', variant: 'destructive' });
      return;
    }
    try {
      if (isNew) {
        const created = await jobService.createJob(editJob);
        setJobs(prev => [created, ...prev]);
        toast({ title: 'Job created' });
      } else {
        const updated = await jobService.updateJob(editJob._id!, editJob);
        setJobs(prev => prev.map(j => j._id === updated._id ? updated : j));
        toast({ title: 'Job updated' });
      }
      setEditJob(null);
    } catch {
      toast({ title: 'Error', variant: 'destructive' });
    }
  };

  const handleDelete = async (id: string) => {
    await jobService.deleteJob(id);
    setJobs(prev => prev.filter(j => j._id !== id));
    toast({ title: 'Job deleted' });
  };

  const handleStatusChange = async (appId: string, status: ApplicationStatus) => {
    await applicationService.updateStatus(appId, status);
    setApplications(prev => prev.map(a => a._id === appId ? { ...a, status } : a));
    toast({ title: 'Status updated' });
  };

  const addSkill = () => {
    if (skillInput.trim() && editJob) {
      setEditJob({ ...editJob, skills: [...(editJob.skills || []), skillInput.trim()] });
      setSkillInput('');
    }
  };

  const addReq = () => {
    if (reqInput.trim() && editJob) {
      setEditJob({ ...editJob, requirements: [...(editJob.requirements || []), reqInput.trim()] });
      setReqInput('');
    }
  };

  return (
    <Layout>
      <div className="mx-auto max-w-7xl px-4 py-8">
        <h1 className="mb-8 text-3xl font-bold text-foreground">Admin Panel</h1>

        <div className="mb-6 grid gap-4 sm:grid-cols-3">
          <Card>
            <CardContent className="flex items-center gap-3 p-5">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary"><Briefcase className="h-5 w-5" /></div>
              <div><div className="text-xl font-bold">{jobs.length}</div><div className="text-xs text-muted-foreground">Total Jobs</div></div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="flex items-center gap-3 p-5">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary/10 text-secondary"><FileText className="h-5 w-5" /></div>
              <div><div className="text-xl font-bold">{applications.length}</div><div className="text-xs text-muted-foreground">Applications</div></div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="flex items-center gap-3 p-5">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10 text-accent"><Users className="h-5 w-5" /></div>
              <div><div className="text-xl font-bold">{mockUsers.length}</div><div className="text-xs text-muted-foreground">Users</div></div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="jobs">
          <TabsList>
            <TabsTrigger value="jobs">Jobs</TabsTrigger>
            <TabsTrigger value="applications">Applications</TabsTrigger>
            <TabsTrigger value="users">Users</TabsTrigger>
          </TabsList>

          <TabsContent value="jobs">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Job Postings</CardTitle>
                <Button onClick={openNew} size="sm" className="gap-1"><Plus className="h-3 w-3" /> Add Job</Button>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Title</TableHead>
                      <TableHead>Company</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Location</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {jobs.slice(0, 20).map(job => (
                      <TableRow key={job._id}>
                        <TableCell className="font-medium">{job.title}</TableCell>
                        <TableCell>{job.company}</TableCell>
                        <TableCell><Badge variant="outline">{job.type}</Badge></TableCell>
                        <TableCell className="text-muted-foreground">{job.location}</TableCell>
                        <TableCell className="text-right">
                          <Button variant="ghost" size="icon" onClick={() => openEdit(job)}><Pencil className="h-3 w-3" /></Button>
                          <Button variant="ghost" size="icon" onClick={() => handleDelete(job._id)}><Trash2 className="h-3 w-3 text-destructive" /></Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="applications">
            <Card>
              <CardHeader><CardTitle>All Applications</CardTitle></CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Job</TableHead>
                      <TableHead>Applicant</TableHead>
                      <TableHead>Applied</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {applications.map(app => {
                      const applicant = mockUsers.find(u => u._id === app.userId);
                      return (
                        <TableRow key={app._id}>
                          <TableCell className="font-medium">{app.job?.title || 'N/A'}</TableCell>
                          <TableCell>
                            {applicant ? (
                              <span className="flex flex-col text-sm">
                                <span className="font-medium text-foreground">{applicant.name}</span>
                                <span className="text-xs text-muted-foreground">{applicant.email}</span>
                              </span>
                            ) : (
                              app.userId
                            )}
                          </TableCell>
                          <TableCell className="text-muted-foreground">{new Date(app.appliedAt).toLocaleDateString()}</TableCell>
                          <TableCell><ApplicationStatusBadge status={app.status} /></TableCell>
                          <TableCell>
                            <Select value={app.status} onValueChange={v => handleStatusChange(app._id, v as ApplicationStatus)}>
                              <SelectTrigger className="w-32"><SelectValue /></SelectTrigger>
                              <SelectContent>
                                <SelectItem value="applied">Applied</SelectItem>
                                <SelectItem value="shortlisted">Shortlisted</SelectItem>
                                <SelectItem value="accepted">Accepted</SelectItem>
                                <SelectItem value="rejected">Rejected</SelectItem>
                              </SelectContent>
                            </Select>
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="users">
            <Card>
              <CardHeader><CardTitle>Registered Users</CardTitle></CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Name</TableHead>
                      <TableHead>Email</TableHead>
                      <TableHead>Role</TableHead>
                      <TableHead>Joined</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {mockUsers.map(u => (
                      <TableRow key={u._id}>
                        <TableCell className="font-medium">{u.name}</TableCell>
                        <TableCell>{u.email}</TableCell>
                        <TableCell><Badge variant="outline">{u.role.replace('_', ' ')}</Badge></TableCell>
                        <TableCell className="text-muted-foreground">{new Date(u.createdAt).toLocaleDateString()}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      {/* Edit/Create Job Modal */}
      <Dialog open={!!editJob} onOpenChange={() => setEditJob(null)}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{isNew ? 'Create Job' : 'Edit Job'}</DialogTitle>
          </DialogHeader>
          {editJob && (
            <div className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div><Label>Title</Label><Input value={editJob.title} onChange={e => setEditJob({ ...editJob, title: e.target.value })} className="mt-1" /></div>
                <div><Label>Company</Label><Input value={editJob.company} onChange={e => setEditJob({ ...editJob, company: e.target.value })} className="mt-1" /></div>
                <div><Label>Location</Label><Input value={editJob.location} onChange={e => setEditJob({ ...editJob, location: e.target.value })} className="mt-1" /></div>
                <div>
                  <Label>Type</Label>
                  <Select value={editJob.type} onValueChange={v => setEditJob({ ...editJob, type: v as JobType })}>
                    <SelectTrigger className="mt-1"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="full-time">Full Time</SelectItem>
                      <SelectItem value="part-time">Part Time</SelectItem>
                      <SelectItem value="internship">Internship</SelectItem>
                      <SelectItem value="contract">Contract</SelectItem>
                      <SelectItem value="remote">Remote</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Experience Level</Label>
                  <Select value={editJob.experienceLevel} onValueChange={v => setEditJob({ ...editJob, experienceLevel: v as ExperienceLevel })}>
                    <SelectTrigger className="mt-1"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="entry">Entry</SelectItem>
                      <SelectItem value="mid">Mid</SelectItem>
                      <SelectItem value="senior">Senior</SelectItem>
                      <SelectItem value="lead">Lead</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div><Label>Category</Label><Input value={editJob.category} onChange={e => setEditJob({ ...editJob, category: e.target.value })} className="mt-1" /></div>
              </div>
              <div>
                <Label>Description</Label>
                <Textarea value={editJob.description} onChange={e => setEditJob({ ...editJob, description: e.target.value })} rows={4} className="mt-1" />
              </div>
              <div>
                <Label>Skills</Label>
                <div className="flex flex-wrap gap-1 mb-2">
                  {editJob.skills?.map((s, i) => (
                    <Badge key={i} variant="secondary" className="gap-1 pr-1">
                      {s}
                      <button onClick={() => setEditJob({ ...editJob, skills: editJob.skills?.filter((_, j) => j !== i) })} className="ml-1 rounded-full hover:bg-muted p-0.5">×</button>
                    </Badge>
                  ))}
                </div>
                <div className="flex gap-2">
                  <Input value={skillInput} onChange={e => setSkillInput(e.target.value)} placeholder="Add skill..." onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), addSkill())} />
                  <Button variant="outline" size="sm" onClick={addSkill}>Add</Button>
                </div>
              </div>
              <div>
                <Label>Requirements</Label>
                <ul className="mb-2 space-y-1">
                  {editJob.requirements?.map((r, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm">
                      <span className="flex-1">{r}</span>
                      <button onClick={() => setEditJob({ ...editJob, requirements: editJob.requirements?.filter((_, j) => j !== i) })} className="text-destructive text-xs">×</button>
                    </li>
                  ))}
                </ul>
                <div className="flex gap-2">
                  <Input value={reqInput} onChange={e => setReqInput(e.target.value)} placeholder="Add requirement..." onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), addReq())} />
                  <Button variant="outline" size="sm" onClick={addReq}>Add</Button>
                </div>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditJob(null)}>Cancel</Button>
            <Button onClick={handleSaveJob}>{isNew ? 'Create' : 'Save Changes'}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </Layout>
  );
}
