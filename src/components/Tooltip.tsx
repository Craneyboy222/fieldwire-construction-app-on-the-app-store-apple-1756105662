import React, { useState } from 'react';

interface TooltipProps {
  text: string;
  children: React.ReactNode;
}

const Tooltip: React.FC<TooltipProps> = ({ text, children }) => {
  const [visible, setVisible] = useState(false);

  return (
    <span
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
      className="relative"
    >
      {children}
      {visible && (
        <div className="absolute bg-black text-white text-xs rounded py-1 px-2 bottom-full mb-1">
          {text}
        </div>
      )}
    </span>
  );
};

export default Tooltip;
