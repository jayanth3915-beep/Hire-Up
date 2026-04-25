import { JobFilters, JobType, ExperienceLevel } from '@/types';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Search, X } from 'lucide-react';

interface Props {
  filters: JobFilters;
  onChange: (filters: JobFilters) => void;
}

const jobTypes: { value: JobType; label: string }[] = [
  { value: 'full-time', label: 'Full Time' },
  { value: 'part-time', label: 'Part Time' },
  { value: 'internship', label: 'Internship' },
  { value: 'contract', label: 'Contract' },
  { value: 'remote', label: 'Remote' },
];

const experienceLevels: { value: ExperienceLevel; label: string }[] = [
  { value: 'entry', label: 'Entry Level' },
  { value: 'mid', label: 'Mid Level' },
  { value: 'senior', label: 'Senior' },
  { value: 'lead', label: 'Lead' },
];

const categories = ['Engineering', 'Design', 'Product', 'Data Science', 'Marketing', 'Sales', 'Operations', 'Finance'];

export function FilterSidebar({ filters, onChange }: Props) {
  const update = (partial: Partial<JobFilters>) => onChange({ ...filters, ...partial, page: 1 });
  const hasFilters = filters.type || filters.experienceLevel || filters.category || filters.location;

  return (
    <div className="space-y-5">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Search jobs, skills, companies..."
          value={filters.search || ''}
          onChange={e => update({ search: e.target.value })}
          className="pl-10"
        />
      </div>

      <div>
        <Input
          placeholder="Location"
          value={filters.location || ''}
          onChange={e => update({ location: e.target.value })}
        />
      </div>

      <div>
        <label className="mb-1.5 block text-xs font-semibold text-muted-foreground uppercase tracking-wider">Job Type</label>
        <Select value={filters.type || ''} onValueChange={v => update({ type: (v || undefined) as JobType })}>
          <SelectTrigger><SelectValue placeholder="All types" /></SelectTrigger>
          <SelectContent>
            {jobTypes.map(t => <SelectItem key={t.value} value={t.value}>{t.label}</SelectItem>)}
          </SelectContent>
        </Select>
      </div>

      <div>
        <label className="mb-1.5 block text-xs font-semibold text-muted-foreground uppercase tracking-wider">Experience</label>
        <Select value={filters.experienceLevel || ''} onValueChange={v => update({ experienceLevel: (v || undefined) as ExperienceLevel })}>
          <SelectTrigger><SelectValue placeholder="All levels" /></SelectTrigger>
          <SelectContent>
            {experienceLevels.map(l => <SelectItem key={l.value} value={l.value}>{l.label}</SelectItem>)}
          </SelectContent>
        </Select>
      </div>

      <div>
        <label className="mb-1.5 block text-xs font-semibold text-muted-foreground uppercase tracking-wider">Category</label>
        <Select value={filters.category || ''} onValueChange={v => update({ category: v || undefined })}>
          <SelectTrigger><SelectValue placeholder="All categories" /></SelectTrigger>
          <SelectContent>
            {categories.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}
          </SelectContent>
        </Select>
      </div>

      {hasFilters && (
        <Button variant="ghost" size="sm" className="w-full gap-2" onClick={() => onChange({ page: 1, limit: 9 })}>
          <X className="h-3 w-3" /> Clear Filters
        </Button>
      )}
    </div>
  );
}
