type ToastProps = {
  type: 'success' | 'error' | 'info';
  message: string;
};

const toastStyles = {
  error:
    'fixed bottom-6 right-6 z-50 rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-900 shadow-sm',
  info: 'fixed bottom-6 right-6 z-50 rounded-md border border-blue-200 bg-blue-50 px-4 py-3 text-sm font-medium text-blue-900 shadow-sm',
  success:
    'fixed bottom-6 right-6 z-50 rounded-md border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-900 shadow-sm',
};

export const Toast = ({ type, message }: ToastProps) => {
  return (
    <div
      className={toastStyles[type]}
      role="status"
    >
      {message}
    </div>
  );
};
