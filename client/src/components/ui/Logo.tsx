import { Link } from 'react-router-dom';

const Logo = ({ className = '' }: { className?: string }) => {
  return (
    <Link to="/" className={`flex items-center ${className}`}>
      <span className="text-xl font-bold text-primary">
        Job<span className="text-secondary">Hunt</span> Ghana
      </span>
    </Link>
  );
};

export default Logo;