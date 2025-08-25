import React from 'react';
import { AiOutlineLoading3Quarters } from 'react-icons/ai';

const Loading: React.FC = () => {
  return (
    <div role="status" aria-busy="true" className="flex justify-center items-center py-4">
      <AiOutlineLoading3Quarters className="animate-spin text-gray-600" size={24} />
    </div>
  );
};

export default Loading;
