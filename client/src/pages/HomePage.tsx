import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiSearch, FiUser, FiBriefcase, FiCheckCircle } from 'react-icons/fi';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';

const HomePage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/jobs?query=${encodeURIComponent(searchQuery)}`);
    }
  };

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5
      }
    }
  };

  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-50 to-primary-100 py-20">
        <div className="container mx-auto px-4">
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-3xl mx-auto text-center"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Find Your Dream Job in Ghana
            </h1>
            <p className="text-lg md:text-xl text-gray-700 mb-8">
              Connect with top employers and discover career opportunities across Ghana. 
              Your next career move starts here.
            </p>

            <form 
              onSubmit={handleSearch}
              className="flex flex-col md:flex-row gap-2 max-w-2xl mx-auto"
            >
              <div className="relative flex-1">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FiSearch className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type="text"
                  className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary"
                  placeholder="Job title, keywords, or company"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <Button type="submit" size="lg">
                Search Jobs
              </Button>
            </form>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <motion.h2 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-3xl font-bold text-center mb-12"
          >
            How JobHunt Ghana Works
          </motion.h2>

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            <motion.div variants={itemVariants}>
              <Card className="h-full flex flex-col items-center text-center p-8">
                <div className="bg-primary-50 p-4 rounded-full mb-6">
                  <FiUser className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-3">Create an Account</h3>
                <p className="text-gray-600">
                  Sign up as a job seeker or employer. Build your profile to stand out 
                  from the crowd or post job openings to find the right talent.
                </p>
              </Card>
            </motion.div>

            <motion.div variants={itemVariants}>
              <Card className="h-full flex flex-col items-center text-center p-8">
                <div className="bg-primary-50 p-4 rounded-full mb-6">
                  <FiBriefcase className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-3">Find or Post Jobs</h3>
                <p className="text-gray-600">
                  Browse thousands of job listings across Ghana or post job opportunities 
                  to reach qualified candidates quickly and efficiently.
                </p>
              </Card>
            </motion.div>

            <motion.div variants={itemVariants}>
              <Card className="h-full flex flex-col items-center text-center p-8">
                <div className="bg-primary-50 p-4 rounded-full mb-6">
                  <FiCheckCircle className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-3">Apply or Hire</h3>
                <p className="text-gray-600">
                  Apply for positions with just a few clicks or review applications, 
                  chat with candidates, and find your perfect match.
                </p>
              </Card>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary py-16">
        <div className="container mx-auto px-4">
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto text-center"
          >
            <h2 className="text-3xl font-bold text-white mb-6">
              Ready to Take the Next Step in Your Career?
            </h2>
            <p className="text-lg text-white opacity-90 mb-8">
              Join thousands of job seekers and employers on JobHunt Ghana today.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Button 
                variant="secondary" 
                size="lg"
                onClick={() => navigate('/register')}
              >
                Create an Account
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                className="bg-white hover:bg-gray-100 border-white text-primary"
                onClick={() => navigate('/jobs')}
              >
                Browse Jobs
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default HomePage;