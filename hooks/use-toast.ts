'use client';

import { useState } from 'react';

type ToastState = {
  type: 'success' | 'error' | 'info';
  message: string;
};

export const useToast = () => {
  const [toast, setToast] = useState<ToastState | null>(null);

  return {
    toast,
    clearToast: () => setToast(null),
    showError: (message: string) => setToast({ type: 'error', message }),
    showInfo: (message: string) => setToast({ type: 'info', message }),
    showSuccess: (message: string) => setToast({ type: 'success', message }),
  };
};
