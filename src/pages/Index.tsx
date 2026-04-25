import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Layout } from '@/components/Layout';
import { useAuth } from '@/contexts/AuthContext';
import { mockJobs } from '@/data/mockData';
import { JobCard } from '@/components/JobCard';
import { jobService } from '@/services/jobService';
import {
  Search, Briefcase, Users, FileText, Code, Palette, BarChart3,
  Megaphone, DollarSign, Settings, ArrowRight, TrendingUp, Zap
} from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const categories = [
  { name: 'Engineering', icon: Code, count: 120, color: 'bg-primary/10 text-primary' },
  { name: 'Design', icon: Palette, count: 45, color: 'bg-secondary/10 text-secondary' },
  { name: 'Data Science', icon: BarChart3, count: 67, color: 'bg-accent/10 text-accent' },
  { name: 'Marketing', icon: Megaphone, count: 34, color: 'bg-destructive/10 text-destructive' },
  { name: 'Finance', icon: DollarSign, count: 28, color: 'bg-primary/10 text-primary' },
  { name: 'Operations', icon: Settings, count: 22, color: 'bg-secondary/10 text-secondary' },
];

const stats = [
  { label: 'Jobs Posted', value: '2,400+', icon: Briefcase },
  { label: 'Active Users', value: '18,000+', icon: Users },
  { label: 'Applications', value: '45,000+', icon: FileText },
  { label: 'Hire Rate', value: '94%', icon: TrendingUp },
];

export default function Home() {
  const { isAuthenticated, user } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const recommendedJobs = user ? jobService.getRecommendedJobs(user.skills, 3) : mockJobs.slice(0, 3);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    navigate(`/jobs?search=${encodeURIComponent(searchQuery)}`);
  };

  return (
    <Layout>
      {/* Hero */}
      <section className="relative overflow-hidden px-4 py-20 md:py-28" style={{ background: 'var(--gradient-hero)' }}>
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImciIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMSIgZmlsbD0icmdiYSgyNTUsMjU1LDI1NSwwLjEpIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCBmaWxsPSJ1cmwoI2cpIiB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIi8+PC9zdmc+')] opacity-50" />
        <div className="relative mx-auto max-w-4xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm font-medium text-white backdrop-blur-sm">
            <Zap className="h-4 w-4" /> Over 2,400 jobs available now
          </div>
          <h1 className="mb-4 text-4xl font-extrabold tracking-tight text-white md:text-6xl">
            Find Your <span className="text-orange-300">Dream Job</span>
          </h1>
          <p className="mx-auto mb-8 max-w-2xl text-lg text-white/80">
            Discover opportunities from top companies worldwide. Your next career move starts here.
          </p>
          <form onSubmit={handleSearch} className="mx-auto flex max-w-xl gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Job title, skills, or company..."
                className="h-12 rounded-xl border-0 bg-white pl-11 text-foreground shadow-lg"
              />
            </div>
            <Button type="submit" size="lg" className="h-12 rounded-xl bg-secondary px-6 text-secondary-foreground hover:bg-secondary/90 shadow-lg">
              Search
            </Button>
          </form>
        </div>
      </section>

      {/* Stats */}
      <section className="border-b bg-card px-4 py-8">
        <div className="mx-auto grid max-w-5xl grid-cols-2 gap-6 md:grid-cols-4">
          {stats.map(s => (
            <div key={s.label} className="text-center">
              <s.icon className="mx-auto mb-2 h-6 w-6 text-primary" />
              <div className="text-2xl font-bold text-foreground">{s.value}</div>
              <div className="text-sm text-muted-foreground">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="px-4 py-16">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8 text-center">
            <h2 className="text-3xl font-bold text-foreground">Browse by Category</h2>
            <p className="mt-2 text-muted-foreground">Find opportunities in your field of expertise</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map(cat => (
              <Link key={cat.name} to={`/jobs?category=${cat.name}`}>
                <Card className="group cursor-pointer transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5">
                  <CardContent className="flex items-center gap-4 p-5">
                    <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${cat.color}`}>
                      <cat.icon className="h-6 w-6" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-foreground">{cat.name}</h3>
                      <p className="text-sm text-muted-foreground">{cat.count} open positions</p>
                    </div>
                    <ArrowRight className="h-4 w-4 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Jobs */}
      <section className="bg-muted/50 px-4 py-16">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8 flex items-center justify-between">
            <div>
              <h2 className="text-3xl font-bold text-foreground">
                {isAuthenticated ? 'Recommended For You' : 'Featured Jobs'}
              </h2>
              <p className="mt-2 text-muted-foreground">
                {isAuthenticated ? 'Based on your skills and preferences' : 'Top opportunities from leading companies'}
              </p>
            </div>
            <Link to="/jobs">
              <Button variant="outline" className="gap-2">View All <ArrowRight className="h-4 w-4" /></Button>
            </Link>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {recommendedJobs.map(job => <JobCard key={job._id} job={job} />)}
          </div>
        </div>
      </section>

      {/* CTA */}
      {!isAuthenticated && (
        <section className="px-4 py-20">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold text-foreground">Ready to Launch Your Career?</h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Create your profile, upload your resume, and start applying to jobs in minutes.
            </p>
            <Link to="/register">
              <Button size="lg" className="mt-6 gap-2 bg-secondary text-secondary-foreground hover:bg-secondary/90">
                Get Started Free <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </section>
      )}
    </Layout>
  );
}
