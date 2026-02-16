'use client';

import { useState } from 'react';
import { Settings, User, CreditCard, Lock, Bell, Palette, Globe, Save } from 'lucide-react';
import styles from './admin-settings.module.css';

export default function AdminSettingsPage() {
    return (
        <div className={styles.page}>
            <div className={styles.header}>
                <div>
                    <h1 className={styles.title}><Settings size={24} /> Settings</h1>
                    <p className={styles.subtitle}>Manage your account and system preferences</p>
                </div>
            </div>

            <div className={styles.layout}>
                <div className={styles.sidebar}>
                    <button className={`${styles.navItem} ${styles.active}`}><User size={18} /> Profile</button>
                    <button className={styles.navItem}><CreditCard size={18} /> Billing</button>
                    <button className={styles.navItem}><Lock size={18} /> Security</button>
                    <button className={styles.navItem}><Bell size={18} /> Notifications</button>
                    <button className={styles.navItem}><Palette size={18} /> Appearance</button>
                </div>

                <div className={styles.content}>
                    <div className={styles.card}>
                        <h3 className={styles.sectionTitle}>Profile Information</h3>
                        <div className={styles.formGrid}>
                            <div className={styles.inputGroup}>
                                <label>Full Name</label>
                                <input type="text" defaultValue="Janmejay Singh" />
                            </div>
                            <div className={styles.inputGroup}>
                                <label>Email Address</label>
                                <input type="email" defaultValue="janmejay@projecthub.in" />
                            </div>
                            <div className={styles.inputGroup}>
                                <label>Phone</label>
                                <input type="tel" defaultValue="+91 76973 47683" />
                            </div>
                            <div className={styles.inputGroup}>
                                <label>Company Name</label>
                                <input type="text" defaultValue="ProjectHub" />
                            </div>
                        </div>
                    </div>

                    <div className={styles.card}>
                        <h3 className={styles.sectionTitle}>Preferences</h3>
                        <div className={styles.toggleRow}>
                            <div>
                                <span className={styles.toggleLabel}>Email Notifications</span>
                                <span className={styles.toggleDesc}>Receive emails about new project updates</span>
                            </div>
                            <label className={styles.toggle}>
                                <input type="checkbox" defaultChecked />
                                <span className={styles.slider}></span>
                            </label>
                        </div>
                        <div className={styles.toggleRow}>
                            <div>
                                <span className={styles.toggleLabel}>Dark Mode</span>
                                <span className={styles.toggleDesc}>Use dark theme by default</span>
                            </div>
                            <label className={styles.toggle}>
                                <input type="checkbox" defaultChecked />
                                <span className={styles.slider}></span>
                            </label>
                        </div>
                    </div>

                    <div className={styles.actions}>
                        <button className="btn btn-primary"><Save size={18} /> Save Changes</button>
                    </div>
                </div>
            </div>
        </div>
    );
}
