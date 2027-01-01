'use client';

import { useEffect } from 'react';
import { useAppStore } from '@/store';

export default function PWAProvider({ children }: { children: React.ReactNode }) {
    const { setOnline, setDeferredPrompt, setShowInstallBanner, addToast } = useAppStore();

    // Online/Offline detection
    useEffect(() => {
        const handleOnline = () => {
            setOnline(true);
            addToast({ title: 'Back Online', message: 'Connected. Demo data is local only; no sync occurs.', type: 'success' });
        };
        const handleOffline = () => {
            setOnline(false);
            addToast({ title: 'Offline Mode', message: 'Connection unavailable. No background sync is enabled.', type: 'warning' });
        };

        window.addEventListener('online', handleOnline);
        window.addEventListener('offline', handleOffline);
        setOnline(navigator.onLine);

        return () => {
            window.removeEventListener('online', handleOnline);
            window.removeEventListener('offline', handleOffline);
        };
    }, [setOnline, addToast]);

    // PWA Install prompt
    useEffect(() => {
        const handler = (e: Event) => {
            e.preventDefault();
            setDeferredPrompt(e);
            // Smart trigger: show after 2nd visit
            const visits = parseInt(localStorage.getItem('ph_visits') || '0');
            localStorage.setItem('ph_visits', String(visits + 1));
            if (visits >= 1) {
                const dismissed = localStorage.getItem('ph_install_dismissed');
                if (!dismissed || Date.now() - parseInt(dismissed) > 7 * 24 * 60 * 60 * 1000) {
                    setTimeout(() => setShowInstallBanner(true), 30000);
                }
            }
        };

        window.addEventListener('beforeinstallprompt', handler);
        return () => window.removeEventListener('beforeinstallprompt', handler);
    }, [setDeferredPrompt, setShowInstallBanner]);

    // Register service worker
    useEffect(() => {
        if ('serviceWorker' in navigator) {
            navigator.serviceWorker.register('/sw.js').then((reg) => {
                console.log('SW registered:', reg.scope);
            }).catch((err) => {
                console.log('SW registration failed:', err);
            });
        }
    }, []);

    return <>{children}</>;
}
