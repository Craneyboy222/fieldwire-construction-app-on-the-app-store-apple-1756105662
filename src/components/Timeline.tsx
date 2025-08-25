import React from 'react';

interface TimelineItem {
  time: string;
  title: string;
  description: string;
}

interface TimelineProps {
  items: TimelineItem[];
}

const Timeline: React.FC<TimelineProps> = ({ items }) => {
  return (
    <div className="relative">
      <div className="border-l-2 border-gray-200">
        {items.map((item, index) => (
          <div key={index} className="mb-4 flex items-center">
            <div className="bg-blue-500 h-8 w-8 rounded-full flex items-center justify-center">
              <span className="text-white">
                {item.time}
              </span>
            </div>
            <div className="ml-4">
              <h4 className="font-bold">{item.title}</h4>
              <p>{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Timeline;
