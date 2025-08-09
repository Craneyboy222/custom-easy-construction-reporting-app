import React from 'react';

interface TimelineItem {
  date: string;
  title: string;
  description: string;
}

interface TimelineProps {
  items: TimelineItem[];
}

const Timeline: React.FC<TimelineProps> = ({ items }) => {
  return (
    <div className="relative">
      <div className="border-l-2 border-blue-500 absolute h-full left-4"></div>
      {items.map((item, index) => (
        <div key={index} className="mb-8 flex items-center">
          <div className="bg-blue-500 w-8 h-8 rounded-full absolute left-0 flex items-center justify-center">
            <span className="text-white text-sm">{index + 1}</span>
          </div>
          <div className="ml-10">
            <h3 className="text-lg font-semibold text-gray-900">{item.title}</h3>
            <time className="block mb-2 text-sm text-gray-500">{item.date}</time>
            <p className="text-gray-700">{item.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Timeline;