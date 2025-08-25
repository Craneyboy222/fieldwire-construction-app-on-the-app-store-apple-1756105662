import React from 'react';

interface BadgeProps {
  label: string;
  type?: 'success' | 'error' | 'warning' | 'info';
}

const Badge: React.FC<BadgeProps> = ({ label, type = 'info' }) => {
  const typeClasses = {
    success: 'bg-green-500',
    error: 'bg-red-500',
    warning: 'bg-yellow-500',
    info: 'bg-blue-500',
  };

  return (
    <span className={`text-white text-xs font-bold py-1 px-3 rounded-full ${typeClasses[type]}`} aria-label={`Badge: ${label}`}>
      {label}
    </span>
  );
};

export default Badge;
