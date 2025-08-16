import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import LoadingSpinner from '../ui/LoadingSpinner';

interface ProtectedRouteProps {
  allowedRoles?: ('ADMIN' | 'EMPLOYER' | 'JOB_SEEKER')[];
}

const ProtectedRoute = ({ allowedRoles }: ProtectedRouteProps) => {
  const { user, isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="h-screen flex items-center justify-center">
        <LoadingSpinner size="large" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // If no specific roles are required, any authenticated user can access
  if (!allowedRoles || allowedRoles.length === 0) {
    return <Outlet />;
  }

  // Check if user's role is allowed
  if (user && allowedRoles.includes(user.role)) {
    return <Outlet />;
  }

  // Redirect to appropriate dashboard based on role
  if (user) {
    switch (user.role) {
      case 'ADMIN':
        return <Navigate to="/admin/dashboard" replace />;
      case 'EMPLOYER':
        return <Navigate to="/employer/dashboard" replace />;
      case 'JOB_SEEKER':
        return <Navigate to="/jobseeker/dashboard" replace />;
      default:
        return <Navigate to="/" replace />;
    }
  }

  return <Navigate to="/login" replace />;
};

export default ProtectedRoute;