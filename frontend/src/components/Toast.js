import React from 'react';

const Toast = ({ message, type = 'success' }) => {
  const bgColor = type === 'success' ? 'bg-green-600' : type === 'error' ? 'bg-red-600' : 'bg-blue-600';

  return (
    <div className={`fixed top-4 right-4 ${bgColor} text-white px-6 py-3 rounded-lg shadow-lg toast z-50`}>
      <div className="flex items-center gap-2">
        {type === 'success' && <span>✓</span>}
        {type === 'error' && <span>✕</span>}
        <span>{message}</span>
      </div>
    </div>
  );
};

export default Toast;
