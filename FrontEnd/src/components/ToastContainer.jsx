import React from 'react';
import { useApp } from '../context/AppContext';

export default function ToastContainer() {
    const { toasts } = useApp();

    if (toasts.length === 0) return null;

    return (
        <div id="toast-container">
            {toasts.map((t) => {
                let icon = 'ℹ️';
                if (t.type === 'success') icon = '✅';
                if (t.type === 'warning') icon = '⚠️';
                if (t.type === 'error') icon = '❌';

                return (
                    <div
                        key={t.id}
                        className={`toast ${t.type}`}
                        style={t.leaving ? { animation: 'toastOut 0.3s forwards' } : undefined}
                    >
                        <span>{icon}</span>
                        <span>{t.message}</span>
                    </div>
                );
            })}
        </div>
    );
}

