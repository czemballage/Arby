
import React from 'react';

interface Props {
  message: string;
}

const LoadingOverlay: React.FC<Props> = ({ message }) => {
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-white/80 backdrop-blur-sm">
      <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mb-4"></div>
      <p className="text-xl font-bold text-gray-800 animate-pulse">{message}</p>
    </div>
  );
};

export default LoadingOverlay;
