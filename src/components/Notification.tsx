import React from 'react';

interface NotificationProps {
  title: string;
  message: string;
  onDismiss: () => void;
}

const Notification: React.FC<NotificationProps> = ({ title, message, onDismiss }) => {
  return (
    <div className="bg-white shadow-md rounded-lg p-4 max-w-sm w-full" role="alert">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold">{title}</h3>
          <p>{message}</p>
        </div>
        <button
          onClick={onDismiss}
          className="text-gray-600 hover:text-gray-800"
          aria-label="Dismiss notification"
        >
          &times;
        </button>
      </div>
    </div>
  );
};

export default Notification;
