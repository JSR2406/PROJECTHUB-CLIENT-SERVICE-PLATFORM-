'use client';

import { useState } from 'react';
import { useAppStore } from '@/store';
import {
    Users, Search, Mail, Phone, Building, FolderOpen,
    IndianRupee, Calendar, Eye, MessageSquare, ArrowUpRight
} from 'lucide-react';
import Link from 'next/link';
import styles from './clients.module.css';

export default function AdminClientsPage() {
    const [search, setSearch] = useState('');
    const { clients, projects, invoices } = useAppStore();

    const filteredClients = clients.filter(client =>
        client.name.toLowerCase().includes(search.toLowerCase()) ||
        client.email.toLowerCase().includes(search.toLowerCase()) ||
        (client.company || '').toLowerCase().includes(search.toLowerCase())
    );

    const getClientProjects = (clientId: string) =>
        projects.filter(p => p.clientId === clientId);

    const getClientRevenue = (clientId: string) =>
        invoices.filter(i => i.clientId === clientId && i.status === 'paid')
            .reduce((sum, i) => sum + (i.totalAmount || 0), 0);

    return (
        <div className={styles.page}>
            <div className={styles.header}>
                <div>
                    <h1 className={styles.title}>
                        <Users size={24} /> Client Management
                    </h1>
                    <p className={styles.subtitle}>
                        {clients.length} total clients • {clients.filter(c => c.projectCount > 0).length} active
                    </p>
                </div>
            </div>

            {/* Search */}
            <div className={styles.searchWrap}>
                <Search size={16} className={styles.searchIcon} />
                <input
                    type="text"
                    className={styles.searchInput}
                    placeholder="Search clients by name, email, or company..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
            </div>

            {/* Client Cards */}
            <div className={styles.clientsGrid}>
                {filteredClients.map((client, i) => {
                    const clientProjects = getClientProjects(client.id);
                    const revenue = getClientRevenue(client.id);
                    const activeProject = clientProjects.find(p => p.status !== 'completed');

                    return (
                        <div
                            key={client.id}
                            className={styles.clientCard}
                            style={{ animationDelay: `${i * 80}ms` }}
                        >
                            <div className={styles.clientHeader}>
                                <div className={styles.clientAvatar}>
                                    <span>{client.name.split(' ').map(n => n[0]).join('')}</span>
                                </div>
                                <div className={styles.clientInfo}>
                                    <h3 className={styles.clientName}>{client.name}</h3>
                                    {client.company && (
                                        <span className={styles.clientCompany}>
                                            <Building size={12} /> {client.company}
                                        </span>
                                    )}
                                </div>
                            </div>

                            <div className={styles.clientContact}>
                                <a href={`mailto:${client.email}`} className={styles.contactItem}>
                                    <Mail size={13} /> {client.email}
                                </a>
                                <a href={`tel:${client.phone}`} className={styles.contactItem}>
                                    <Phone size={13} /> {client.phone}
                                </a>
                            </div>

                            <div className={styles.clientStats}>
                                <div className={styles.clientStat}>
                                    <FolderOpen size={14} />
                                    <span>{client.projectCount} project{client.projectCount !== 1 ? 's' : ''}</span>
                                </div>
                                <div className={styles.clientStat}>
                                    <IndianRupee size={14} />
                                    <span>₹{(revenue / 1000).toFixed(1)}K earned</span>
                                </div>
                                <div className={styles.clientStat}>
                                    <Calendar size={14} />
                                    <span>Joined {new Date(client.joinedAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                                </div>
                            </div>

                            {/* Active project */}
                            {activeProject && (
                                <div className={styles.activeProject}>
                                    <span className={styles.activeLabel}>Active Project</span>
                                    <div className={styles.activeProjectInfo}>
                                        <span className={styles.activeProjectName}>{activeProject.title}</span>
                                        <div className={styles.activeProgressWrap}>
                                            <div className={styles.activeProgressBar}>
                                                <div
                                                    className={styles.activeProgressFill}
                                                    style={{ width: `${activeProject.progress}%` }}
                                                />
                                            </div>
                                            <span className={styles.activeProgressLabel}>{activeProject.progress}%</span>
                                        </div>
                                    </div>
                                </div>
                            )}

                            <div className={styles.clientActions}>
                                <Link href={`/portal/messages`} className={styles.clientAction}>
                                    <MessageSquare size={14} /> Message
                                </Link>
                                <Link href={`/portal/projects`} className={styles.clientAction}>
                                    <Eye size={14} /> View Projects
                                </Link>
                            </div>
                        </div>
                    );
                })}
            </div>

            {filteredClients.length === 0 && (
                <div className={styles.emptyState}>
                    <Users size={40} />
                    <p>No clients found matching &quot;{search}&quot;</p>
                </div>
            )}
        </div>
    );
}
