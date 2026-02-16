'use client';

import { useAppStore } from '@/store';
import { CheckCircle, AlertTriangle, Info, AlertCircle, X } from 'lucide-react';
import styles from './Toast.module.css';

const ICONS = {
    success: CheckCircle,
    warning: AlertTriangle,
    info: Info,
    error: AlertCircle,
};

export default function ToastContainer() {
    const { toasts, removeToast } = useAppStore();

    if (toasts.length === 0) return null;

    return (
        <div className={styles.container}>
            {toasts.map((toast) => {
                const Icon = ICONS[toast.type];
                return (
                    <div key={toast.id} className={`${styles.toast} ${styles[toast.type]}`}>
                        <div className={styles.icon}>
                            <Icon size={18} />
                        </div>
                        <div className={styles.content}>
                            <span className={styles.title}>{toast.title}</span>
                            <span className={styles.message}>{toast.message}</span>
                        </div>
                        <button className={styles.closeBtn} onClick={() => removeToast(toast.id)}>
                            <X size={14} />
                        </button>
                    </div>
                );
            })}
        </div>
    );
}
