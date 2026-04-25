import { useState, useEffect } from 'react';
import './Toast.css';

let toastCallback = null;

export const showToast = (message, type = 'success') => {
  if (toastCallback) toastCallback({ message, type, id: Date.now() });
};

const Toast = () => {
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    toastCallback = (toast) => {
      setToasts((prev) => [...prev, toast]);
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== toast.id));
      }, 3200);
    };
    return () => { toastCallback = null; };
  }, []);

  return (
    <div className="toast-container">
      {toasts.map((toast) => (
        <div key={toast.id} className={`toast toast--${toast.type}`}>
          <span className="toast-icon">
            {toast.type === 'success' ? '✓' : toast.type === 'error' ? '✕' : 'ℹ'}
          </span>
          {toast.message}
        </div>
      ))}
    </div>
  );
};

export default Toast;
