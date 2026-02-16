'use client';

import { useAppStore } from '@/store';
import Sidebar from '@/components/layout/Sidebar';
import TopBar from '@/components/layout/TopBar';
import BottomNav from '@/components/layout/BottomNav';
import styles from './portal-layout.module.css';

export default function PortalLayout({ children }: { children: React.ReactNode }) {
    const { sidebarCollapsed } = useAppStore();

    return (
        <div className={styles.layout}>
            <Sidebar />
            <div className={`${styles.main} ${sidebarCollapsed ? styles.collapsed : ''}`}>
                <TopBar />
                <main className={styles.content}>
                    {children}
                </main>
            </div>
            <BottomNav />
        </div>
    );
}
