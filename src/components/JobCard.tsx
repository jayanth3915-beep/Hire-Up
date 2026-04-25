import { Link } from 'react-router-dom';
import { Job } from '@/types';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { MapPin, Clock, Briefcase, DollarSign } from 'lucide-react';

const typeColors: Record<string, string> = {
  'full-time': 'bg-primary/10 text-primary border-primary/20',
  'part-time': 'bg-secondary/10 text-secondary border-secondary/20',
  internship: 'bg-accent/10 text-accent border-accent/20',
  contract: 'bg-destructive/10 text-destructive border-destructive/20',
  remote: 'bg-primary/10 text-primary border-primary/20',
};

function formatSalary(salary?: { min: number; max: number; currency: string }) {
  if (!salary) return null;
  const fmt = (n: number) => `$${(n / 1000).toFixed(0)}k`;
  return `${fmt(salary.min)} - ${fmt(salary.max)}`;
}

function timeAgo(dateStr: string) {
  const days = Math.floor((Date.now() - new Date(dateStr).getTime()) / 86400000);
  if (days === 0) return 'Today';
  if (days === 1) return 'Yesterday';
  if (days < 7) return `${days}d ago`;
  if (days < 30) return `${Math.floor(days / 7)}w ago`;
  return `${Math.floor(days / 30)}mo ago`;
}

export function JobCard({ job }: { job: Job }) {
  return (
    <Card className="group border-l-4 border-l-primary transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5">
      <CardContent className="p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <Badge variant="outline" className={typeColors[job.type] || ''}>
                {job.type.replace('-', ' ')}
              </Badge>
              <span className="text-xs text-muted-foreground">{timeAgo(job.postedAt)}</span>
            </div>
            <Link to={`/jobs/${job._id}`}>
              <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors truncate">
                {job.title}
              </h3>
            </Link>
            <p className="text-sm font-medium text-muted-foreground">{job.company}</p>
          </div>
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary font-bold text-lg">
            {job.company[0]}
          </div>
        </div>

        <div className="mt-3 flex flex-wrap gap-3 text-xs text-muted-foreground">
          <span className="flex items-center gap-1"><MapPin className="h-3 w-3" />{job.location}</span>
          <span className="flex items-center gap-1"><Briefcase className="h-3 w-3" />{job.experienceLevel}</span>
          {job.salary && <span className="flex items-center gap-1"><DollarSign className="h-3 w-3" />{formatSalary(job.salary)}</span>}
        </div>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {job.skills.slice(0, 4).map(skill => (
            <span key={skill} className="rounded-md bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
              {skill}
            </span>
          ))}
          {job.skills.length > 4 && (
            <span className="text-xs text-muted-foreground">+{job.skills.length - 4}</span>
          )}
        </div>

        <div className="mt-4 flex items-center justify-between">
          <Link to={`/jobs/${job._id}`}>
            <Button size="sm" variant="outline" className="text-xs">View Details</Button>
          </Link>
          <Link to={`/jobs/${job._id}`}>
            <Button size="sm" className="text-xs">Apply Now</Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
