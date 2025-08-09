import React from 'react';
import './Avatar.css';

type AvatarProps = {
  src: string;
  alt: string;
  size?: 'small' | 'medium' | 'large';
};

const Avatar: React.FC<AvatarProps> = ({ src, alt, size = 'medium' }) => {
  const sizeClass = size === 'small' ? 'w-8 h-8' : size === 'medium' ? 'w-12 h-12' : 'w-16 h-16';
  return (
    <img
      src={src}
      alt={alt}
      className={`avatar ${sizeClass} rounded-full object-cover`}
      loading="lazy"
    />
  );
};

export default Avatar;