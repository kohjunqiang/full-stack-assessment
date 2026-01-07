'use client';

import { useEffect } from 'react';

interface NotificationBannerProps {
  message: string;
  onClose: () => void;
  type?: 'success' | 'error' | 'info';
  autoHide?: boolean;
  duration?: number;
}

export default function NotificationBanner({
  message,
  onClose,
  type = 'success',
  autoHide = true,
  duration = 5000,
}: NotificationBannerProps) {
  useEffect(() => {
    if (autoHide) {
      const timer = setTimeout(() => {
        onClose();
      }, duration);
      return () => clearTimeout(timer);
    }
  }, [autoHide, duration, onClose]);

  const bgColor =
    type === 'success'
      ? 'bg-green-500'
      : type === 'error'
        ? 'bg-red-500'
        : 'bg-blue-500';

  return (
    <div
      className={`fixed top-20 right-4 ${bgColor} text-white px-6 py-3 rounded-lg shadow-lg flex items-center gap-4 z-50`}
    >
      <span>{message}</span>
      <button
        onClick={onClose}
        className="text-white hover:text-gray-200 font-bold"
      >
        &times;
      </button>
    </div>
  );
}
