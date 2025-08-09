import React from 'react';

interface FilterProps {
  options: string[];
  selected: string;
  onChange: (value: string) => void;
}

const Filter: React.FC<FilterProps> = ({ options, selected, onChange }) => {
  return (
    <div className="flex space-x-2">
      {options.map(option => (
        <button
          key={option}
          className={`p-2 rounded ${selected === option ? 'bg-blue-500 text-white' : 'bg-gray-200'}`}
          onClick={() => onChange(option)}
        >
          {option}
        </button>
      ))}
    </div>
  );
};

export default Filter;