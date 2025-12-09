
import React, { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
}

const Card: React.FC<CardProps> = ({ children, className = '' }) => {
  return (
    <div
      className={`bg-base-200 dark:bg-dark-base-200 rounded-xl shadow-lg p-4 sm:p-6 ${className}`}
    >
      {children}
    </div>
  );
};

export default Card;
