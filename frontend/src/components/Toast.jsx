import React, { useEffect } from 'react';

export default function Toast({ show, message, onClose, type = 'info' }) {
  useEffect(() => {
    if (!show) return;
    const id = setTimeout(() => onClose?.(), 3500);
    return () => clearTimeout(id);
  }, [show]);

  if (!show) return null;
  const bg = type === 'success' ? 'bg-green-600' : type === 'error' ? 'bg-red-600' : 'bg-primary';
  return (
    <div className="fixed right-6 bottom-6 z-50">
      <div className={`${bg} text-white px-4 py-3 rounded-lg shadow-lg max-w-xs flex items-start gap-2`}>
        <span>{type === 'success' ? '✅' : type === 'error' ? '❌' : 'ℹ️'}</span>
        <div className="text-sm">{message}</div>
      </div>
    </div>
  );
}
