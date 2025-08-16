import { Routes, Route } from 'react-router-dom';
import { lazy, Suspense } from 'react';
import LoadingSpinner from './components/ui/LoadingSpinner';
import { AuthProvider } from './contexts/AuthContext';
import ProtectedRoute from './components/routing/ProtectedRoute';
import MainLayout from './components/layouts/MainLayout';

// Lazy load pages for better performance
const HomePage = lazy(() => import('./pages/HomePage'));
const LoginPage = lazy(() => import('./pages/auth/LoginPage'));
const RegisterPage = lazy(() => import('./pages/auth/RegisterPage'));
const ForgotPasswordPage = lazy(() => import('./pages/auth/ForgotPasswordPage'));
const JobsPage = lazy(() => import('./pages/jobs/JobsPage'));
// const JobDetailPage = lazy(() => import('./pages/jobs/JobDetailPage'));
// const EmployerDashboard = lazy(() => import('./pages/employer/EmployerDashboard'));
// const PostJobPage = lazy(() => import('./pages/employer/PostJobPage'));
// const JobSeekerDashboard = lazy(() => import('./pages/jobseeker/JobSeekerDashboard'));
// const ProfilePage = lazy(() => import('./pages/profile/ProfilePage'));
// const MessagesPage = lazy(() => import('./pages/messages/MessagesPage'));
// const AdminDashboard = lazy(() => import('./pages/admin/AdminDashboard'));
// const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

function App() {
  return (
    <AuthProvider>
      <Suspense fallback={<div className="flex h-screen items-center justify-center"><LoadingSpinner size="large" /></div>}>
        <Routes>
          {/* Public routes */}
          <Route element={<MainLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/forgot-password" element={<ForgotPasswordPage />} />
            <Route path="/jobs" element={<JobsPage />} />
            {/* <Route path="/jobs/:id" element={<JobDetailPage />} /> */}
          </Route>

          {/* Protected routes - Employer */}
          <Route element={<ProtectedRoute allowedRoles={['EMPLOYER']} />}>
            {/* <Route path="/employer/dashboard" element={<EmployerDashboard />} /> */}
            {/* <Route path="/employer/post-job" element={<PostJobPage />} /> */}
            {/* <Route path="/employer/edit-job/:id" element={<PostJobPage />} /> */}
          </Route>

          {/* Protected routes - Job Seeker */}
          <Route element={<ProtectedRoute allowedRoles={['JOB_SEEKER']} />}>
            {/* <Route path="/jobseeker/dashboard" element={<JobSeekerDashboard />} /> */}
          </Route>

          {/* Protected routes - Admin */}
          <Route element={<ProtectedRoute allowedRoles={['ADMIN']} />}>
            {/* <Route path="/admin/dashboard" element={<AdminDashboard />} /> */}
          </Route>

          {/* Protected routes - Any authenticated user */}
          <Route element={<ProtectedRoute />}>
            {/* <Route path="/profile" element={<ProfilePage />} /> */}
            {/* <Route path="/messages" element={<MessagesPage />} /> */}
            {/* <Route path="/messages/:conversationId" element={<MessagesPage />} /> */}
          </Route>

          {/* 404 page */}
          {/* <Route path="*" element={<NotFoundPage />} /> */}
        </Routes>
      </Suspense>
    </AuthProvider>
  );
}

export default App;