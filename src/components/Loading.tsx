import React from 'react';
import { FaSpinner } from 'react-icons/fa';

const Loading: React.FC = () => (
  <div role="alert" aria-live="assertive" className="flex items-center justify-center h-full">
    <FaSpinner className="animate-spin text-blue-500" size={24} />
    <span className="ml-2 text-blue-500">Loading...</span>
  </div>
);

export default Loading;