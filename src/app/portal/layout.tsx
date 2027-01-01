'use client';

import { useAppStore } from '@/store';
import { isDemo } from '@/services/data-policy';
import Link from 'next/link';
import Sidebar from '@/components/layout/Sidebar';
import TopBar from '@/components/layout/TopBar';
import BottomNav from '@/components/layout/BottomNav';
import styles from './portal-layout.module.css';

export default function PortalLayout({ children }: { children: React.ReactNode }) {
    const { sidebarCollapsed, dataScope, dataStatus } = useAppStore();
    if (!isDemo) return (
        <main style={{ padding: 40 }}>
            <h1>Client data unavailable</h1>
            <p>Live tenant authentication, authorization and payment verification are not enabled. No client data is loaded or substituted.</p>
            <Link href="/">Return home</Link>
        </main>
    );
    if (dataScope !== 'client' || dataStatus === 'loading') return <main style={{ padding: 40 }} role="status">Loading fictional demo records…</main>;
    if (dataStatus === 'unavailable') return <main style={{ padding: 40 }} role="alert">Demo data unavailable. Reload to try again.</main>;

    return (
        <div className={styles.layout}>
            <Sidebar />
            <div className={`${styles.main} ${sidebarCollapsed ? styles.collapsed : ''}`}>
                <TopBar />
                <main className={styles.content}>
                    <div role="status" style={{ marginBottom: 16, padding: 12, border: '1px solid #f59e0b', borderRadius: 8 }}>
                        Demo only — fictional client data and sample payment statuses. No real billing, sync or messages. Do not enter real client information.
                    </div>
                    {children}
                </main>
            </div>
            <BottomNav />
        </div>
    );
}
