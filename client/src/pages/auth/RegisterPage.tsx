import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import Card from '../../components/ui/Card';
import { useAuth } from '../../contexts/AuthContext';

interface RegisterFormData {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  confirmPassword: string;
  role: 'EMPLOYER' | 'JOB_SEEKER';
  phoneNumber?: string;
}

const RegisterPage = () => {
  const [isLoading, setIsLoading] = useState(false);
  const { register, handleSubmit, watch, formState: { errors } } = useForm<RegisterFormData>({
    defaultValues: {
      role: 'JOB_SEEKER'
    }
  });
  const { register: registerUser } = useAuth();
  const navigate = useNavigate();

  const password = watch('password');

  const onSubmit = async (data: RegisterFormData) => {
    const { confirmPassword, ...registerData } = data;
    
    setIsLoading(true);
    try {
      await registerUser(registerData);
      navigate('/');
    } catch (error) {
      console.error('Registration error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        <Card>
          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold text-gray-900">Create an account</h1>
            <p className="mt-2 text-gray-600">Join JobHunt Ghana today</p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <Input
                label="First Name"
                type="text"
                id="firstName"
                autoComplete="given-name"
                error={errors.firstName?.message}
                {...register('firstName', { 
                  required: 'First name is required' 
                })}
              />

              <Input
                label="Last Name"
                type="text"
                id="lastName"
                autoComplete="family-name"
                error={errors.lastName?.message}
                {...register('lastName', { 
                  required: 'Last name is required' 
                })}
              />
            </div>

            <Input
              label="Email Address"
              type="email"
              id="email"
              autoComplete="email"
              error={errors.email?.message}
              {...register('email', { 
                required: 'Email is required',
                pattern: {
                  value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                  message: 'Invalid email address',
                }
              })}
            />

            <Input
              label="Phone Number (Optional)"
              type="tel"
              id="phoneNumber"
              autoComplete="tel"
              error={errors.phoneNumber?.message}
              {...register('phoneNumber')}
            />

            <Input
              label="Password"
              type="password"
              id="password"
              autoComplete="new-password"
              error={errors.password?.message}
              {...register('password', { 
                required: 'Password is required',
                minLength: {
                  value: 6,
                  message: 'Password must be at least 6 characters',
                }
              })}
            />

            <Input
              label="Confirm Password"
              type="password"
              id="confirmPassword"
              error={errors.confirmPassword?.message}
              {...register('confirmPassword', { 
                required: 'Please confirm your password',
                validate: value => value === password || 'Passwords do not match',
              })}
            />

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                I am registering as:
              </label>
              <div className="flex space-x-4">
                <label className="flex items-center">
                  <input 
                    type="radio" 
                    value="JOB_SEEKER" 
                    className="mr-2 h-4 w-4 text-primary focus:ring-primary" 
                    {...register('role', { required: true })}
                  />
                  <span>Job Seeker</span>
                </label>
                <label className="flex items-center">
                  <input 
                    type="radio" 
                    value="EMPLOYER" 
                    className="mr-2 h-4 w-4 text-primary focus:ring-primary" 
                    {...register('role', { required: true })}
                  />
                  <span>Employer</span>
                </label>
              </div>
            </div>

            <Button type="submit" fullWidth isLoading={isLoading}>
              Create Account
            </Button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600">
              Already have an account?{' '}
              <Link to="/login" className="text-primary hover:text-primary-600 font-medium">
                Sign in
              </Link>
            </p>
          </div>
        </Card>
      </motion.div>
    </div>
  );
};

export default RegisterPage;