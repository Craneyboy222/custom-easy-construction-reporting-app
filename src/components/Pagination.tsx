import React from 'react';
import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/solid';
import { usePagination, DOTS } from '../hooks/usePagination';
import './Pagination.css';

type PaginationProps = {
  onPageChange: (page: number) => void;
  totalCount: number;
  siblingCount?: number;
  currentPage: number;
  pageSize: number;
};

const Pagination: React.FC<PaginationProps> = ({ onPageChange, totalCount, siblingCount = 1, currentPage, pageSize }) => {
  const paginationRange = usePagination({ currentPage, totalCount, siblingCount, pageSize });

  if (currentPage === 0 || paginationRange.length < 2) {
    return null;
  }

  const onNext = () => onPageChange(currentPage + 1);

  const onPrevious = () => onPageChange(currentPage - 1);

  return (
    <ul className="pagination-container">
      <li
        className={`pagination-item ${currentPage === 1 ? 'disabled' : ''}`}
        onClick={onPrevious}
        aria-label="Previous page"
      >
        <ChevronLeftIcon className="w-5 h-5" />
      </li>
      {paginationRange.map((pageNumber, index) => {
        if (pageNumber === DOTS) {
          return <li key={index} className="pagination-item dots">&#8230;</li>;
        }

        return (
          <li
            key={index}
            className={`pagination-item ${pageNumber === currentPage ? 'selected' : ''}`}
            onClick={() => onPageChange(Number(pageNumber))}
            aria-label={`Page ${pageNumber}`}
          >
            {pageNumber}
          </li>
        );
      })}
      <li
        className={`pagination-item ${currentPage === Math.ceil(totalCount / pageSize) ? 'disabled' : ''}`}
        onClick={onNext}
        aria-label="Next page"
      >
        <ChevronRightIcon className="w-5 h-5" />
      </li>
    </ul>
  );
};

export default Pagination;