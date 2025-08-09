import React from 'react';

interface CheckboxProps {
  label: string;
  name: string;
  checked: boolean;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  error?: string;
}

const Checkbox: React.FC<CheckboxProps> = ({ label, name, checked, onChange, error }) => (
  <div className="flex items-center mb-4">
    <input
      id={name}
      name={name}
      type="checkbox"
      checked={checked}
      onChange={onChange}
      className="focus:ring-blue-500 h-4 w-4 text-blue-600 border-gray-300 rounded"
    />
    <label htmlFor={name} className="ml-2 block text-gray-700">
      {label}
    </label>
    {error && <p id={`${name}-error`} className="ml-4 text-sm text-red-600">{error}</p>}
  </div>
);

export default Checkbox;