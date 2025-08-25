import React, { useState } from 'react';

interface TabsProps {
  tabs: { label: string; content: React.ReactNode }[];
}

const Tabs: React.FC<TabsProps> = ({ tabs }) => {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <div>
      <div className="flex border-b">
        {tabs.map((tab, index) => (
          <button
            key={index}
            className={`py-2 px-4 ${index === activeTab ? 'border-blue-500 text-blue-500' : 'text-gray-500'}`}
            onClick={() => setActiveTab(index)}
            role="tab"
            aria-selected={index === activeTab}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div role="tabpanel" className="p-4">
        {tabs[activeTab].content}
      </div>
    </div>
  );
};

export default Tabs;
