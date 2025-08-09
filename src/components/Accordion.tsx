import React, { useState } from 'react';

interface AccordionProps {
  items: { title: string; content: string }[];
}

const Accordion: React.FC<AccordionProps> = ({ items }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleItem = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="space-y-2">
      {items.map((item, index) => (
        <div key={index} className="border rounded">
          <button
            className="w-full text-left p-2 bg-gray-200"
            onClick={() => toggleItem(index)}
            aria-expanded={openIndex === index}
          >
            {item.title}
          </button>
          {openIndex === index && <div className="p-2">{item.content}</div>}
        </div>
      ))}
    </div>
  );
};

export default Accordion;