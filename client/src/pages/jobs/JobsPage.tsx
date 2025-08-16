import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { FiInfo } from 'react-icons/fi';
import JobCard from '../../components/jobs/JobCard';
import type { Job } from '../../components/jobs/JobCard';
import SearchFilters from '../../components/jobs/SearchFilters';
import type { JobFilters } from '../../components/jobs/SearchFilters';
import Button from '../../components/ui/Button';
import LoadingSpinner from '../../components/ui/LoadingSpinner';
import { useAuth } from '../../contexts/AuthContext';

interface PaginationData {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

const JobsPage = () => {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [pagination, setPagination] = useState<PaginationData>({
    total: 0,
    page: 1,
    limit: 10,
    totalPages: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchParams, setSearchParams] = useSearchParams();
  const [savedJobs, setSavedJobs] = useState<string[]>([]);
  const { user, isAuthenticated } = useAuth();

  // Get initial filters from URL
  const getFiltersFromUrl = (): JobFilters => {
    return {
      query: searchParams.get('query') || undefined,
      location: searchParams.get('location') || undefined,
      jobType: searchParams.get('jobType') || undefined,
      salaryMin: searchParams.get('salaryMin') || undefined,
      salaryMax: searchParams.get('salaryMax') || undefined,
      experience: searchParams.get('experience') || undefined,
    };
  };

  // Function to fetch jobs with filters
  const fetchJobs = async (filters: JobFilters, page: number = 1) => {
    setLoading(true);
    setError(null);
    
    try {
      // Build query string
      const params = new URLSearchParams();
      
      if (filters.query) params.append('query', filters.query);
      if (filters.location) params.append('location', filters.location);
      if (filters.jobType) params.append('jobType', filters.jobType);
      if (filters.salaryMin) params.append('salaryMin', filters.salaryMin);
      if (filters.salaryMax) params.append('salaryMax', filters.salaryMax);
      if (filters.experience) params.append('experience', filters.experience);
      
      params.append('page', page.toString());
      params.append('limit', '10');
      
      const response = await axios.get(`/api/jobs/search?${params.toString()}`);
      setJobs(response.data.jobListings);
      setPagination(response.data.meta);
      
      // Update URL with current filters
      setSearchParams(params);
    } catch (error) {
      console.error('Error fetching jobs:', error);
      setError('Failed to load jobs. Please try again.');
      setJobs([]);
    } finally {
      setLoading(false);
    }
  };

  // Fetch saved jobs for the user
  const fetchSavedJobs = async () => {
    if (isAuthenticated && user?.role === 'JOB_SEEKER') {
      try {
        const response = await axios.get('/api/job-seekers/saved-jobs');
        setSavedJobs(response.data.savedJobs.map((item: any) => item.jobId));
      } catch (error) {
        console.error('Error fetching saved jobs:', error);
      }
    }
  };

  // Handle saving/unsaving jobs
  const handleSaveJob = async (jobId: string) => {
    if (!isAuthenticated) {
      // Redirect to login or show login prompt
      return;
    }
    
    try {
      if (savedJobs.includes(jobId)) {
        await axios.delete(`/api/jobs/${jobId}/save`);
        setSavedJobs(savedJobs.filter(id => id !== jobId));
      } else {
        await axios.post(`/api/jobs/${jobId}/save`);
        setSavedJobs([...savedJobs, jobId]);
      }
    } catch (error) {
      console.error('Error saving job:', error);
    }
  };

  // Handle filter changes
  const handleFilterChange = (newFilters: JobFilters) => {
    fetchJobs(newFilters, 1); // Reset to first page when filters change
  };

  // Handle page change
  const handlePageChange = (newPage: number) => {
    fetchJobs(getFiltersFromUrl(), newPage);
  };

  // Initial data fetch
  useEffect(() => {
    fetchJobs(getFiltersFromUrl());
    if (isAuthenticated) {
      fetchSavedJobs();
    }
  }, [isAuthenticated]);

  return (
    <div className="max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">Find Jobs in Ghana</h1>
      
      {/* Search filters */}
      <SearchFilters 
        initialFilters={getFiltersFromUrl()}
        onFilter={handleFilterChange}
        isLoading={loading}
      />
      
      {/* Results section */}
      <div className="mb-8">
        {loading ? (
          <div className="flex justify-center py-12">
            <LoadingSpinner size="large" />
          </div>
        ) : error ? (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-md flex items-center">
            <FiInfo className="mr-2" /> {error}
          </div>
        ) : jobs.length === 0 ? (
          <div className="bg-blue-50 border border-blue-200 text-blue-700 px-4 py-8 rounded-md text-center">
            <p className="text-lg mb-2">No jobs found matching your search criteria.</p>
            <p>Try adjusting your filters or search for something else.</p>
          </div>
        ) : (
          <>
            <p className="text-gray-600 mb-4">
              Showing {jobs.length} of {pagination.total} jobs
            </p>
            <AnimatePresence>
              <div className="space-y-4">
                {jobs.map(job => (
                  <JobCard 
                    key={job.id} 
                    job={job}
                    onSave={() => handleSaveJob(job.id)}
                    isSaved={savedJobs.includes(job.id)}
                  />
                ))}
              </div>
            </AnimatePresence>
            
            {/* Pagination */}
            {pagination.totalPages > 1 && (
              <div className="mt-8 flex justify-center">
                <div className="flex space-x-2">
                  <Button
                    variant="outline"
                    onClick={() => handlePageChange(pagination.page - 1)}
                    disabled={pagination.page === 1}
                  >
                    Previous
                  </Button>
                  
                  {/* Page numbers */}
                  <div className="flex space-x-2">
                    {Array.from({ length: pagination.totalPages }, (_, i) => i + 1)
                      .filter(page => {
                        // Show first page, last page, and pages around current page
                        const current = pagination.page;
                        return page === 1 || 
                          page === pagination.totalPages || 
                          (page >= current - 1 && page <= current + 1);
                      })
                      .map((page, index, array) => {
                        // Add ellipsis
                        if (index > 0 && array[index - 1] !== page - 1) {
                          return (
                            <div key={`ellipsis-${page}`} className="flex space-x-2">
                              <span className="px-3 py-2">...</span>
                              <Button
                                variant={pagination.page === page ? 'primary' : 'outline'}
                                onClick={() => handlePageChange(page)}
                              >
                                {page}
                              </Button>
                            </div>
                          );
                        }
                        return (
                          <Button
                            key={page}
                            variant={pagination.page === page ? 'primary' : 'outline'}
                            onClick={() => handlePageChange(page)}
                          >
                            {page}
                          </Button>
                        );
                      })}
                  </div>
                  
                  <Button
                    variant="outline"
                    onClick={() => handlePageChange(pagination.page + 1)}
                    disabled={pagination.page === pagination.totalPages}
                  >
                    Next
                  </Button>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default JobsPage;