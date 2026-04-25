import { Briefcase } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="border-t bg-card">
      <div className="mx-auto max-w-7xl px-4 py-12">
        <div className="grid gap-8 md:grid-cols-4">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                <Briefcase className="h-4 w-4 text-primary-foreground" />
              </div>
              <span className="text-lg font-bold">HireUp</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Your gateway to discovering dream jobs and launching your career.
            </p>
          </div>
          <div>
            <h4 className="mb-3 text-sm font-semibold">For Job Seekers</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link to="/jobs" className="hover:text-foreground">Browse Jobs</Link></li>
              <li><Link to="/dashboard" className="hover:text-foreground">My Applications</Link></li>
              <li><Link to="/profile" className="hover:text-foreground">My Profile</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="mb-3 text-sm font-semibold">Resources</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><span className="hover:text-foreground cursor-pointer">Career Tips</span></li>
              <li><span className="hover:text-foreground cursor-pointer">Resume Builder</span></li>
              <li><span className="hover:text-foreground cursor-pointer">Interview Prep</span></li>
            </ul>
          </div>
          <div>
            <h4 className="mb-3 text-sm font-semibold">Company</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><span className="hover:text-foreground cursor-pointer">About Us</span></li>
              <li><span className="hover:text-foreground cursor-pointer">Contact</span></li>
              <li><span className="hover:text-foreground cursor-pointer">Privacy Policy</span></li>
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t pt-8 text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} HireUp. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
