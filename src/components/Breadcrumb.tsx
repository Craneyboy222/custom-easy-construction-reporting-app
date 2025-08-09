import React from 'react';
import { ChevronRightIcon } from '@heroicons/react/solid';
import './Breadcrumb.css';

type BreadcrumbItem = {
  label: string;
  href?: string;
};

type BreadcrumbProps = {
  items: BreadcrumbItem[];
};

const Breadcrumb: React.FC<BreadcrumbProps> = ({ items }) => {
  return (
    <nav aria-label="breadcrumb">
      <ol className="breadcrumb flex">
        {items.map((item, index) => (
          <li key={index} className="breadcrumb-item">
            {item.href ? (
              <a href={item.href} className="text-blue-600 hover:underline">
                {item.label}
              </a>
            ) : (
              <span>{item.label}</span>
            )}
            {index < items.length - 1 && <ChevronRightIcon className="w-4 h-4 mx-2" />}
          </li>
        ))}
      </ol>
    </nav>
  );
};

export default Breadcrumb;