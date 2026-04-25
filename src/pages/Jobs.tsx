import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Layout } from '@/components/Layout';
import { JobCard } from '@/components/JobCard';
import { FilterSidebar } from '@/components/FilterSidebar';
import { Skeleton } from '@/components/ui/skeleton';
import { Button } from '@/components/ui/button';
import { jobService } from '@/services/jobService';
import { Job, JobFilters } from '@/types';
import { ChevronLeft, ChevronRight, SlidersHorizontal, X } from 'lucide-react';

export default function Jobs() {
  const [searchParams] = useSearchParams();
  const [jobs, setJobs] = useState<Job[]>([]);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState<JobFilters>({
    search: searchParams.get('search') || '',
    category: searchParams.get('category') || undefined,
    page: 1,
    limit: 9,
  });

  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(async () => {
      const result = await jobService.getJobs(filters);
      setJobs(result.data);
      setTotal(result.total);
      setTotalPages(result.totalPages);
      setLoading(false);
    }, 300);
    return () => clearTimeout(timer);
  }, [filters]);

  return (
    <Layout>
      <div className="mx-auto max-w-7xl px-4 py-8">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Job Listings</h1>
            <p className="text-muted-foreground">{total} jobs found</p>
          </div>
          <Button variant="outline" className="gap-2 lg:hidden" onClick={() => setShowFilters(!showFilters)}>
            {showFilters ? <X className="h-4 w-4" /> : <SlidersHorizontal className="h-4 w-4" />}
            Filters
          </Button>
        </div>

        <div className="flex gap-6">
          {/* Filter sidebar */}
          <div className={`${showFilters ? 'block' : 'hidden'} lg:block w-full lg:w-72 shrink-0`}>
            <div className="sticky top-20 rounded-xl border bg-card p-5">
              <h3 className="mb-4 font-semibold text-foreground">Filters</h3>
              <FilterSidebar filters={filters} onChange={setFilters} />
            </div>
          </div>

          {/* Job grid */}
          <div className="flex-1">
            {loading ? (
              <div className="grid gap-4 md:grid-cols-2">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="rounded-xl border p-5">
                    <Skeleton className="mb-3 h-5 w-24" />
                    <Skeleton className="mb-2 h-6 w-3/4" />
                    <Skeleton className="mb-3 h-4 w-1/2" />
                    <Skeleton className="h-4 w-full" />
                  </div>
                ))}
              </div>
            ) : jobs.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-20 text-center">
                <div className="mb-4 text-6xl">🔍</div>
                <h3 className="text-xl font-semibold text-foreground">No jobs found</h3>
                <p className="mt-2 text-muted-foreground">Try adjusting your filters or search terms.</p>
                <Button variant="outline" className="mt-4" onClick={() => setFilters({ page: 1, limit: 9 })}>
                  Clear Filters
                </Button>
              </div>
            ) : (
              <>
                <div className="grid gap-4 md:grid-cols-2">
                  {jobs.map(job => <JobCard key={job._id} job={job} />)}
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="mt-8 flex items-center justify-center gap-2">
                    <Button
                      variant="outline" size="icon"
                      disabled={filters.page === 1}
                      onClick={() => setFilters(f => ({ ...f, page: (f.page || 1) - 1 }))}
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </Button>
                    {Array.from({ length: totalPages }, (_, i) => (
                      <Button
                        key={i + 1}
                        variant={filters.page === i + 1 ? 'default' : 'outline'}
                        size="icon"
                        onClick={() => setFilters(f => ({ ...f, page: i + 1 }))}
                      >
                        {i + 1}
                      </Button>
                    ))}
                    <Button
                      variant="outline" size="icon"
                      disabled={filters.page === totalPages}
                      onClick={() => setFilters(f => ({ ...f, page: (f.page || 1) + 1 }))}
                    >
                      <ChevronRight className="h-4 w-4" />
                    </Button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}
