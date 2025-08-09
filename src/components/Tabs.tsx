import React, { useState } from 'react';
import './Tabs.css';

type Tab = {
  label: string;
  content: React.ReactNode;
};

type TabsProps = {
  tabs: Tab[];
};

const Tabs: React.FC<TabsProps> = ({ tabs }) => {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <div className="tabs">
      <ul className="flex border-b">
        {tabs.map((tab, index) => (
          <li
            key={index}
            className={`mr-1 cursor-pointer ${activeTab === index ? 'active-tab' : ''}`}
            onClick={() => setActiveTab(index)}
            role="tab"
            aria-selected={activeTab === index}
            aria-controls={`panel-${index}`}
            id={`tab-${index}`}
          >
            {tab.label}
          </li>
        ))}
      </ul>
      <div className="tab-content" id={`panel-${activeTab}`} role="tabpanel" aria-labelledby={`tab-${activeTab}`}>
        {tabs[activeTab].content}
      </div>
    </div>
  );
};

export default Tabs;