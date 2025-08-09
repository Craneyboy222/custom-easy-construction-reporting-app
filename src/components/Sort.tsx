import React from 'react';
import { FaSort } from 'react-icons/fa';

interface SortProps {
  onSort: (direction: 'asc' | 'desc') => void;
}

const Sort: React.FC<SortProps> = ({ onSort }) => {
  return (
    <div className="flex space-x-2">
      <button
        className="p-2 bg-gray-200 rounded"
        onClick={() => onSort('asc')}
        aria-label="Sort Ascending"
      >
        <FaSort /> Asc
      </button>
      <button
        className="p-2 bg-gray-200 rounded"
        onClick={() => onSort('desc')}
        aria-label="Sort Descending"
      >
        <FaSort /> Desc
      </button>
    </div>
  );
};

export default Sort;