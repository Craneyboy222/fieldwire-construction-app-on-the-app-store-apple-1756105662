import React from 'react';
import { IconType } from 'react-icons';

interface IconProps {
  icon: IconType;
  size?: number;
  color?: string;
  className?: string;
}

const Icon: React.FC<IconProps> = ({ icon: Icon, size = 24, color = 'currentColor', className }) => {
  return <Icon size={size} color={color} className={className} />;
};

export default Icon;
