'use client';

import { useEffect, useState } from 'react';
import { User, Bell, Download, Save, LogOut } from 'lucide-react';
import { useRouter } from 'next/navigation';
import styles from './profile.module.css';

export default function ProfilePage() {
    const router = useRouter();
    const [user, setUser] = useState({
        name: 'Client Account',
        email: 'client@example.com',
        phone: '',
        company: '',
        role: 'client'
    });

    useEffect(() => {
        const stored = localStorage.getItem('ph_user');
        if (stored) {
            try {
                setUser(JSON.parse(stored));
            } catch (e) {
                console.error('Failed to parse user data');
            }
        }
    }, []);

    const handleLogout = () => {
        localStorage.removeItem('ph_user');
        router.push('/login');
    };

    return (
        <div className={styles.page}>
            <div className={styles.header}>
                <h1 className={styles.title}>My Profile</h1>
                <button onClick={handleLogout} className="btn btn-ghost text-error">
                    <LogOut size={16} /> Sign Out
                </button>
            </div>

            <div className={styles.profileHeader}>
                <div className={styles.avatar}>
                    <span>{user.name ? user.name.split(' ').map(n => n[0]).join('').substring(0, 2) : 'CA'}</span>
                </div>
                <div className={styles.profileInfo}>
                    <h2>{user.name}</h2>
                    <p>{user.email}</p>
                    <span className="badge badge-brand">{user.role === 'admin' ? 'Administrator' : 'Valued Client'}</span>
                </div>
            </div>

            <div className={styles.sections}>
                <div className={styles.section}>
                    <div className={styles.sectionHeader}>
                        <h3><User size={18} /> Personal Information</h3>
                    </div>
                    <div className={styles.formGrid}>
                        <div className={styles.inputGroup}>
                            <label className={styles.inputLabel}>Full Name</label>
                            <input
                                type="text"
                                className={styles.input}
                                value={user.name}
                                onChange={(e) => setUser({ ...user, name: e.target.value })}
                            />
                        </div>
                        <div className={styles.inputGroup}>
                            <label className={styles.inputLabel}>Email</label>
                            <input
                                type="email"
                                className={styles.input}
                                value={user.email}
                                disabled
                                style={{ opacity: 0.7, cursor: 'not-allowed' }}
                            />
                        </div>
                        <div className={styles.inputGroup}>
                            <label className={styles.inputLabel}>Phone</label>
                            <input
                                type="tel"
                                className={styles.input}
                                value={user.phone || ''}
                                placeholder="+91 XXXXX XXXXX"
                                onChange={(e) => setUser({ ...user, phone: e.target.value })}
                            />
                        </div>
                        <div className={styles.inputGroup}>
                            <label className={styles.inputLabel}>Company</label>
                            <input
                                type="text"
                                className={styles.input}
                                value={user.company || ''}
                                placeholder="Your company name"
                                onChange={(e) => setUser({ ...user, company: e.target.value })}
                            />
                        </div>
                    </div>
                    <button className="btn btn-primary" style={{ marginTop: '20px' }}>
                        <Save size={16} /> Save Changes
                    </button>
                </div>

                <div className={styles.section}>
                    <div className={styles.sectionHeader}>
                        <h3><Bell size={18} /> Notification Preferences</h3>
                    </div>
                    <div className={styles.toggleList}>
                        {[
                            { label: 'Project Status Updates', desc: 'Get notified when project status changes', enabled: true },
                            { label: 'New Messages', desc: 'Receive push notifications for new messages', enabled: true },
                            { label: 'Payment Reminders', desc: 'Get reminded about upcoming payments', enabled: true },
                            { label: 'Marketing Emails', desc: 'Receive updates about new features', enabled: false },
                        ].map((item, i) => (
                            <div key={i} className={styles.toggleItem}>
                                <div>
                                    <span className={styles.toggleLabel}>{item.label}</span>
                                    <p className={styles.toggleDesc}>{item.desc}</p>
                                </div>
                                <label className={styles.toggle}>
                                    <input type="checkbox" defaultChecked={item.enabled} />
                                    <span className={styles.toggleSlider} />
                                </label>
                            </div>
                        ))}
                    </div>
                </div>

                <div className={styles.section}>
                    <div className={styles.sectionHeader}>
                        <h3><Download size={18} /> Install App</h3>
                    </div>
                    <p className={styles.installText}>
                        Install ProjectHub on your device for the best experience. Get push notifications, offline access, and native app feel.
                    </p>
                    <button className="btn btn-outline">
                        <Download size={16} /> Install ProjectHub
                    </button>
                </div>
            </div>
        </div>
    );
}
