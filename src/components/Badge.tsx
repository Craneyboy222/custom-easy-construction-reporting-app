import React from 'react';
import './Badge.css';

type BadgeProps = {
  label: string;
  color?: string;
};

const Badge: React.FC<BadgeProps> = ({ label, color = 'bg-blue-500' }) => {
  return (
    <span className={`badge ${color} text-white px-2 py-1 rounded-full text-xs`}>{label}</span>
  );
};

export default Badge;