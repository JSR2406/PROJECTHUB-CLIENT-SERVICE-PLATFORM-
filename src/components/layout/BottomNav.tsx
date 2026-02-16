'use client';

import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { LayoutDashboard, FolderOpen, PlusCircle, Receipt, User } from 'lucide-react';
import styles from './BottomNav.module.css';

const TABS = [
    { href: '/portal', icon: LayoutDashboard, label: 'Home' },
    { href: '/portal/projects', icon: FolderOpen, label: 'Projects' },
    { href: '/portal/new-project', icon: PlusCircle, label: 'New', accent: true },
    { href: '/portal/invoices', icon: Receipt, label: 'Invoices' },
    { href: '/portal/profile', icon: User, label: 'Profile' },
];

export default function BottomNav() {
    const pathname = usePathname();

    return (
        <nav className={styles.bottomNav}>
            {TABS.map((tab) => {
                const isActive = pathname === tab.href ||
                    (tab.href !== '/portal' && pathname.startsWith(tab.href));
                return (
                    <Link
                        key={tab.href}
                        href={tab.href}
                        className={`${styles.tab} ${isActive ? styles.active : ''} ${tab.accent ? styles.accent : ''}`}
                    >
                        <div className={`${styles.iconWrap} ${tab.accent ? styles.accentIcon : ''}`}>
                            <tab.icon size={tab.accent ? 22 : 20} />
                        </div>
                        <span className={styles.label}>{tab.label}</span>
                        {isActive && !tab.accent && <div className={styles.activeDot} />}
                    </Link>
                );
            })}
        </nav>
    );
}
