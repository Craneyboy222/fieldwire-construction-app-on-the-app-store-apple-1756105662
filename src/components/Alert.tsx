import React from 'react';
import classNames from 'classnames';
import { ExclamationCircleIcon } from '@heroicons/react/solid';

interface AlertProps {
  type: 'success' | 'error' | 'warning' | 'info';
  message: string;
  onClose?: () => void;
}

const Alert: React.FC<AlertProps> = ({ type, message, onClose }) => {
  const alertClass = classNames('flex items-center p-4 rounded shadow-md', {
    'bg-green-100 text-green-800': type === 'success',
    'bg-red-100 text-red-800': type === 'error',
    'bg-yellow-100 text-yellow-800': type === 'warning',
    'bg-blue-100 text-blue-800': type === 'info',
  });

  return (
    <div role="alert" className={alertClass}>
      <ExclamationCircleIcon className="h-5 w-5 mr-2" aria-hidden="true" />
      <span className="flex-1">{message}</span>
      {onClose && (
        <button
          onClick={onClose}
          className="ml-auto bg-transparent border-0 text-current"
          aria-label="Close"
        >
          &times;
        </button>
      )}
    </div>
  );
};

export default Alert;
