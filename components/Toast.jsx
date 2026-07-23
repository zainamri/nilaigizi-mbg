'use client';

import { useEffect, useState } from 'react';
import { X, CheckCircle, AlertCircle, Info } from 'lucide-react';

let toastQueue = [];
let listeners = [];

export function showToast(message, type = 'info', duration = 4000) {
  const id = Date.now();
  toastQueue = [...toastQueue, { id, message, type }];
  listeners.forEach(l => l([...toastQueue]));

  if (duration > 0) {
    setTimeout(() => {
      toastQueue = toastQueue.filter(t => t.id !== id);
      listeners.forEach(l => l([...toastQueue]));
    }, duration);
  }
  return id;
}

export default function Toast() {
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    listeners.push(setToasts);
    return () => { listeners = listeners.filter(l => l !== setToasts); };
  }, []);

  const remove = (id) => {
    toastQueue = toastQueue.filter(t => t.id !== id);
    setToasts([...toastQueue]);
  };

  const icons = {
    success: <CheckCircle size={18} color="var(--green-primary)" />,
    error: <AlertCircle size={18} color="var(--red-primary)" />,
    info: <Info size={18} color="var(--blue-secondary)" />,
  };

  return (
    <div style={{
      position: 'fixed', bottom: 24, right: 24, zIndex: 9999,
      display: 'flex', flexDirection: 'column', gap: 10,
    }}>
      {toasts.map(t => (
        <div key={t.id} className={`toast toast-${t.type}`}>
          {icons[t.type]}
          <span style={{ fontSize: 13, color: 'var(--text-primary)', flex: 1, lineHeight: 1.5 }}>
            {t.message}
          </span>
          <button
            onClick={() => remove(t.id)}
            style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', padding: 2 }}
          >
            <X size={14} />
          </button>
        </div>
      ))}
    </div>
  );
}
