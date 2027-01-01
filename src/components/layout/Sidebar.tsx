'use client';

import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { useAppStore } from '@/store';
import {
    LayoutDashboard, FolderOpen, PlusCircle, Receipt,
    Users, Settings, BarChart3, MessageSquare, Briefcase,
    ChevronLeft, ChevronRight, LogOut, Zap, X
} from 'lucide-react';
import styles from './Sidebar.module.css';

const NAV_ITEMS = [
    { href: '/portal', icon: LayoutDashboard, label: 'Dashboard' },
    { href: '/portal/projects', icon: FolderOpen, label: 'My Projects' },
    { href: '/portal/new-project', icon: PlusCircle, label: 'New Project' },
    { href: '/portal/portfolio', icon: Briefcase, label: 'Our Work' },
    { href: '/portal/invoices', icon: Receipt, label: 'Invoices' },
    { href: '/portal/messages', icon: MessageSquare, label: 'Messages' },
    { href: '/portal/profile', icon: Users, label: 'Profile' },
];

const ADMIN_ITEMS = [
    { href: '/admin', icon: LayoutDashboard, label: 'Admin Dashboard' },
    { href: '/admin/projects', icon: FolderOpen, label: 'All Projects' },
    { href: '/admin/messages', icon: MessageSquare, label: 'Messages' },
    { href: '/admin/portfolio', icon: Briefcase, label: 'Portfolio' },
    { href: '/admin/clients', icon: Users, label: 'All Clients' },
    { href: '/admin/invoices', icon: Receipt, label: 'All Invoices' },
    { href: '/admin/analytics', icon: BarChart3, label: 'Analytics' },
    { href: '/admin/settings', icon: Settings, label: 'Settings' },
];

export default function Sidebar() {
    const pathname = usePathname();
    const { sidebarOpen, sidebarCollapsed, toggleSidebar, toggleSidebarCollapse } = useAppStore();
    const isAdmin = pathname.startsWith('/admin');
    const items = isAdmin ? ADMIN_ITEMS : NAV_ITEMS;

    // Simulated User State (In production, use auth context)
    const user = isAdmin
        ? { name: 'Demo Administrator', role: 'Administrator', initials: 'DA' }
        : { name: 'Demo Client 01', role: 'Client', initials: 'CA' };

    return (
        <>
            {/* Mobile Overlay */}
            {!sidebarCollapsed && (
                <div
                    className={`${styles.overlay} hide-desktop`}
                    onClick={toggleSidebar}
                />
            )}

            <aside className={`${styles.sidebar} ${sidebarCollapsed ? styles.collapsed : ''} ${!sidebarCollapsed ? 'show-mobile' : ''}`}>
                {/* Brand */}
                <div className={styles.brand}>
                    <div className={styles.logoIcon}>
                        <Zap size={24} />
                    </div>
                    <div className={styles.brandText}>
                        <span className={styles.brandName}>ProjectHub</span>
                        <span className={styles.brandTag}>{isAdmin ? 'Admin' : 'Client Portal'}</span>
                    </div>
                    <button className={`${styles.closeBtn} hide-desktop`} onClick={toggleSidebar}>
                        <X size={20} />
                    </button>
                </div>

                {/* User Profile Card */}
                <div className={styles.profileCard}>
                    <div className={styles.avatar}>
                        <span>{user.initials}</span>
                    </div>
                    <div className={styles.profileInfo}>
                        <span className={styles.profileName}>{user.name}</span>
                        <span className={styles.profileRole}>{user.role}</span>
                    </div>
                </div>

                {/* Navigation */}
                <nav className={styles.nav}>
                    <span className={styles.navLabel}>{isAdmin ? 'ADMINISTRATION' : 'NAVIGATION'}</span>
                    {items.map((item) => {
                        const isActive = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href));
                        const Icon = item.icon;

                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={`${styles.navItem} ${isActive ? styles.active : ''}`}
                                onClick={() => window.innerWidth < 1024 && toggleSidebar()}
                            >
                                <Icon size={20} />
                                <span>{item.label}</span>
                                {isActive && <div className={styles.activeIndicator} />}
                            </Link>
                        );
                    })}
                </nav>

                {/* Quick Stats (Admin Only) */}
                {isAdmin && !sidebarCollapsed && (
                    <div className={styles.quickStats}>
                        <div className={styles.statItem}>
                            <span className={styles.statValue}>4</span>
                            <span className={styles.statLabel}>Active</span>
                        </div>
                        <div className={styles.statItem}>
                            <span className={styles.statValue}>1</span>
                            <span className={styles.statLabel}>Done</span>
                        </div>
                        <div className={styles.statItem}>
                            <span className={styles.statValue}>2</span>
                            <span className={styles.statLabel}>Pending</span>
                        </div>
                    </div>
                )}

                {/* Bottom Actions */}
                <div className={styles.bottomActions}>
                    <button
                        className={`${styles.collapseBtn} hide-mobile`}
                        onClick={toggleSidebarCollapse}
                        title={sidebarCollapsed ? "Expand" : "Collapse"}
                    >
                        {sidebarCollapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
                        <span>Collapse</span>
                    </button>
                    <Link href="/login" className={styles.navItem}>
                        <LogOut size={20} />
                        <span>Sign Out</span>
                    </Link>
                </div>
            </aside>
        </>
    );
}
