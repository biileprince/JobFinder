import { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  padding?: boolean;
}

const Card = ({ children, className = '', padding = true }: CardProps) => {
  return (
    <div
      className={`
        bg-white rounded-lg shadow-md overflow-hidden
        ${padding ? 'p-6' : ''}
        ${className}
      `}
    >
      {children}
    </div>
  );
};

export default Card;