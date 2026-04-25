import { ApplicationStatus } from '@/types';
import { Badge } from '@/components/ui/badge';

const statusConfig: Record<ApplicationStatus, { label: string; className: string }> = {
  applied: { label: 'Applied', className: 'bg-primary/10 text-primary border-primary/20' },
  shortlisted: { label: 'Shortlisted', className: 'bg-accent/10 text-accent border-accent/20' },
  rejected: { label: 'Rejected', className: 'bg-destructive/10 text-destructive border-destructive/20' },
  accepted: { label: 'Accepted', className: 'bg-accent/10 text-accent border-accent/20' },
};

export function ApplicationStatusBadge({ status }: { status: ApplicationStatus }) {
  const config = statusConfig[status];
  return (
    <Badge variant="outline" className={config.className}>
      {config.label}
    </Badge>
  );
}
