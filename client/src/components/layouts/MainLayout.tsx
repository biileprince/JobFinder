import { Outlet } from 'react-router-dom';

const Header = () => (
  <header className="bg-white shadow">
    <div className="container mx-auto px-4 py-4">
      <div className="flex justify-between items-center">
        <div className="text-xl font-bold text-primary">JobHunt Ghana</div>
        <nav className="hidden md:flex space-x-4">
          <a href="/" className="text-gray-600 hover:text-primary">Home</a>
          <a href="/jobs" className="text-gray-600 hover:text-primary">Jobs</a>
          <a href="/login" className="text-gray-600 hover:text-primary">Login</a>
          <a href="/register" className="text-gray-600 hover:text-primary">Register</a>
        </nav>
      </div>
    </div>
  </header>
);

const Footer = () => (
  <footer className="bg-gray-800 text-white py-8">
    <div className="container mx-auto px-4">
      <p className="text-center">© 2025 JobHunt Ghana. All rights reserved.</p>
    </div>
  </footer>
);

const MainLayout = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">
        <div className="container mx-auto px-4 py-8">
          <Outlet />
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default MainLayout;
