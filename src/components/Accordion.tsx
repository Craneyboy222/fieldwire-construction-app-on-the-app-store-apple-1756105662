import React, { useState } from 'react';

interface AccordionProps {
  title: string;
  children: React.ReactNode;
}

const Accordion: React.FC<AccordionProps> = ({ title, children }) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleAccordion = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className="border-b">
      <button onClick={toggleAccordion} className="w-full text-left p-4 bg-gray-100" aria-expanded={isOpen} aria-controls="accordion-content">
        {title}
      </button>
      {isOpen && <div id="accordion-content" className="p-4 bg-white">{children}</div>}
    </div>
  );
};

export default Accordion;