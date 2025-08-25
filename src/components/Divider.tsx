import React from 'react';

interface DividerProps {
  orientation?: 'horizontal' | 'vertical';
  className?: string;
}

const Divider: React.FC<DividerProps> = ({ orientation = 'horizontal', className }) => {
  const dividerClass = orientation === 'horizontal' ? 'border-t' : 'border-l';

  return (
    <div
      className={`${dividerClass} border-gray-300 ${className}`}
      aria-orientation={orientation}
    ></div>
  );
};

export default Divider;
