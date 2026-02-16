'use client';

import { useState, useRef, useEffect } from 'react';
import { useAppStore } from '@/store';
import {
    Search, Bell, Menu, WifiOff, X,
    CheckCircle, AlertTriangle, Info, AlertCircle
} from 'lucide-react';
import styles from './TopBar.module.css';

const NOTIFICATION_ICONS = {
    success: CheckCircle,
    warning: AlertTriangle,
    info: Info,
    error: AlertCircle,
};

export default function TopBar() {
    const {
        toggleSidebar, isOnline, searchQuery, setSearchQuery,
        notifications, markNotificationRead, unreadCount
    } = useAppStore();
    const [showNotifications, setShowNotifications] = useState(false);
    const [showSearch, setShowSearch] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handler = (e: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
                setShowNotifications(false);
            }
        };
        document.addEventListener('mousedown', handler);
        return () => document.removeEventListener('mousedown', handler);
    }, []);

    const getGreeting = () => {
        const hour = new Date().getHours();
        if (hour < 12) return 'Good morning';
        if (hour < 17) return 'Good afternoon';
        return 'Good evening';
    };

    const formatTimeAgo = (timestamp: string) => {
        const diff = Date.now() - new Date(timestamp).getTime();
        const mins = Math.floor(diff / 60000);
        if (mins < 60) return `${mins}m ago`;
        const hours = Math.floor(mins / 60);
        if (hours < 24) return `${hours}h ago`;
        return `${Math.floor(hours / 24)}d ago`;
    };

    return (
        <header className={styles.topbar}>
            <div className={styles.left}>
                <button className={`${styles.menuBtn} hide-desktop`} onClick={toggleSidebar}>
                    <Menu size={22} />
                </button>
                <div className={styles.greeting}>
                    <h2 className={styles.greetingText}>{getGreeting()}, <span className="gradient-text">Janmejay</span></h2>
                    <p className={styles.date}>
                        {new Date().toLocaleDateString('en-IN', {
                            weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
                        })}
                    </p>
                </div>
            </div>

            <div className={styles.right}>
                {/* Offline indicator */}
                {!isOnline && (
                    <div className={styles.offlineBadge}>
                        <WifiOff size={14} />
                        <span>Offline</span>
                    </div>
                )}

                {/* Search */}
                <div className={`${styles.searchContainer} ${showSearch ? styles.searchOpen : ''}`}>
                    <Search size={18} className={styles.searchIcon} />
                    <input
                        type="text"
                        placeholder="Search projects, clients..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className={styles.searchInput}
                        onFocus={() => setShowSearch(true)}
                        onBlur={() => !searchQuery && setShowSearch(false)}
                    />
                    {searchQuery && (
                        <button className={styles.clearSearch} onClick={() => setSearchQuery('')}>
                            <X size={14} />
                        </button>
                    )}
                </div>

                {/* Notifications */}
                <div className={styles.notifWrapper} ref={dropdownRef}>
                    <button
                        className={styles.iconBtn}
                        onClick={() => setShowNotifications(!showNotifications)}
                    >
                        <Bell size={20} />
                        {unreadCount > 0 && (
                            <span className={styles.badge}>{unreadCount}</span>
                        )}
                    </button>

                    {showNotifications && (
                        <div className={styles.dropdown}>
                            <div className={styles.dropdownHeader}>
                                <h3>Notifications</h3>
                                <span className={styles.badgeCount}>{unreadCount} new</span>
                            </div>
                            <div className={styles.dropdownBody}>
                                {notifications.map((notif) => {
                                    const Icon = NOTIFICATION_ICONS[notif.type];
                                    return (
                                        <button
                                            key={notif.id}
                                            className={`${styles.notifItem} ${!notif.read ? styles.unread : ''}`}
                                            onClick={() => markNotificationRead(notif.id)}
                                        >
                                            <div className={`${styles.notifIcon} ${styles[notif.type]}`}>
                                                <Icon size={16} />
                                            </div>
                                            <div className={styles.notifContent}>
                                                <span className={styles.notifTitle}>{notif.title}</span>
                                                <span className={styles.notifMessage}>{notif.message}</span>
                                                <span className={styles.notifTime}>{formatTimeAgo(notif.timestamp)}</span>
                                            </div>
                                            {!notif.read && <div className={styles.unreadDot} />}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>
                    )}
                </div>

                {/* Profile */}
                <div className={styles.profileBtn}>
                    <div className={styles.profileAvatar}>JS</div>
                </div>
            </div>
        </header>
    );
}
