import React from 'react';
import classNames from 'classnames';

interface AlertProps {
  type: 'success' | 'danger' | 'warning' | 'info';
  message: string;
  onClose?: () => void;
}

const Alert: React.FC<AlertProps> = ({ type, message, onClose }) => {
  return (
    <div
      role="alert"
      aria-live="assertive"
      className={classNames(
        'p-4 mb-4 text-sm rounded-lg',
        {
          'bg-green-100 text-green-700': type === 'success',
          'bg-red-100 text-red-700': type === 'danger',
          'bg-yellow-100 text-yellow-700': type === 'warning',
          'bg-blue-100 text-blue-700': type === 'info'
        }
      )}
    >
      <span>{message}</span>
      {onClose && (
        <button
          type="button"
          className="ml-2 text-sm font-medium"
          onClick={onClose}
          aria-label="Close"
        >
          &times;
        </button>
      )}
    </div>
  );
};

export default Alert;