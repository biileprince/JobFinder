import { Link } from 'react-router-dom';
import { FiMapPin, FiClock, FiBriefcase, FiBookmark, FiDollarSign } from 'react-icons/fi';
import { motion } from 'framer-motion';
import { formatDistanceToNow } from 'date-fns';

export interface Job {
  id: string;
  title: string;
  location: string;
  jobType: string;
  salaryMin?: number | null;
  salaryMax?: number | null;
  salaryCurrency?: string;
  createdAt: string;
  company: {
    name: string;
    logoUrl?: string | null;
  };
  skills?: { skill: string }[];
}

interface JobCardProps {
  job: Job;
  onSave?: () => void;
  isSaved?: boolean;
}

const JobCard = ({ job, onSave, isSaved = false }: JobCardProps) => {
  // Format job type to be more readable
  const formatJobType = (type: string) => {
    return type.split('_').map(word => 
      word.charAt(0) + word.slice(1).toLowerCase()
    ).join(' ');
  };

  // Format salary range
  const formatSalary = () => {
    if (!job.salaryMin && !job.salaryMax) return 'Salary not specified';
    
    const currency = job.salaryCurrency || 'GHS';
    
    if (job.salaryMin && job.salaryMax) {
      return `${currency} ${job.salaryMin.toLocaleString()} - ${job.salaryMax.toLocaleString()}`;
    } else if (job.salaryMin) {
      return `${currency} ${job.salaryMin.toLocaleString()}+`;
    } else if (job.salaryMax) {
      return `Up to ${currency} ${job.salaryMax.toLocaleString()}`;
    }
  };
  
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow"
    >
      <Link to={`/jobs/${job.id}`} className="block p-6">
        <div className="flex justify-between items-start">
          <div className="flex items-start space-x-4">
            <div className="flex-shrink-0">
              {job.company.logoUrl ? (
                <img 
                  src={job.company.logoUrl} 
                  alt={job.company.name} 
                  className="w-12 h-12 rounded"
                />
              ) : (
                <div className="w-12 h-12 rounded bg-gray-200 flex items-center justify-center text-gray-500 font-bold">
                  {job.company.name.charAt(0)}
                </div>
              )}
            </div>
            <div>
              <h2 className="text-xl font-semibold text-gray-800 hover:text-primary transition-colors">
                {job.title}
              </h2>
              <p className="text-gray-600 mt-1">{job.company.name}</p>
              
              <div className="mt-3 flex flex-wrap gap-2">
                <div className="flex items-center text-gray-500 text-sm">
                  <FiMapPin className="mr-1" />
                  <span>{job.location}</span>
                </div>
                <div className="flex items-center text-gray-500 text-sm">
                  <FiBriefcase className="mr-1" />
                  <span>{formatJobType(job.jobType)}</span>
                </div>
                <div className="flex items-center text-gray-500 text-sm">
                  <FiDollarSign className="mr-1" />
                  <span>{formatSalary()}</span>
                </div>
                <div className="flex items-center text-gray-500 text-sm">
                  <FiClock className="mr-1" />
                  <span>{formatDistanceToNow(new Date(job.createdAt), { addSuffix: true })}</span>
                </div>
              </div>
              
              {job.skills && job.skills.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-1">
                  {job.skills.slice(0, 3).map((item, index) => (
                    <span 
                      key={index}
                      className="bg-primary-50 text-primary text-xs px-2 py-1 rounded"
                    >
                      {item.skill}
                    </span>
                  ))}
                  {job.skills.length > 3 && (
                    <span className="text-xs px-2 py-1">+{job.skills.length - 3} more</span>
                  )}
                </div>
              )}
            </div>
          </div>
          
          {onSave && (
            <button 
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                onSave();
              }}
              className="text-gray-500 hover:text-primary transition-colors focus:outline-none"
              aria-label={isSaved ? 'Unsave job' : 'Save job'}
            >
              <FiBookmark className={`h-5 w-5 ${isSaved ? 'fill-current text-primary' : ''}`} />
            </button>
          )}
        </div>
      </Link>
    </motion.div>
  );
};

export default JobCard ;