import React from 'react';

interface RadioProps {
  label: string;
  name: string;
  value: string;
  checked: boolean;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  error?: string;
}

const Radio: React.FC<RadioProps> = ({ label, name, value, checked, onChange, error }) => (
  <div className="flex items-center mb-4">
    <input
      id={value}
      name={name}
      type="radio"
      value={value}
      checked={checked}
      onChange={onChange}
      className="focus:ring-blue-500 h-4 w-4 text-blue-600 border-gray-300"
    />
    <label htmlFor={value} className="ml-2 block text-gray-700">
      {label}
    </label>
    {error && <p id={`${value}-error`} className="ml-4 text-sm text-red-600">{error}</p>}
  </div>
);

export default Radio;