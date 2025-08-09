import React from 'react';

interface NotificationProps {
  title: string;
  message: string;
  onDismiss: () => void;
}

const Notification: React.FC<NotificationProps> = ({ title, message, onDismiss }) => {
  return (
    <div className="bg-white shadow-md rounded-lg p-4 max-w-sm mx-auto" role="alert">
      <div className="flex justify-between items-center">
        <div>
          <h4 className="text-lg font-semibold">{title}</h4>
          <p>{message}</p>
        </div>
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss notification"
          className="text-gray-500 hover:text-gray-700"
        >
          &times;
        </button>
      </div>
    </div>
  );
};

export default Notification;