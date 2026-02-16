'use client';

import Link from 'next/link';
import { useAppStore } from '@/store';
import {
    FolderOpen, CheckCircle, Clock, IndianRupee,
    ArrowRight, Zap, ExternalLink, Calendar,
    MessageSquare, Receipt, Eye
} from 'lucide-react';
import styles from './dashboard.module.css';

const STATUS_COLORS: Record<string, string> = {
    lead: '#8B5CF6',
    requirements: '#3B82F6',
    development: '#06B6D4',
    review: '#F59E0B',
    revision: '#EF4444',
    completed: '#10B981',
};

const STATUS_LABELS: Record<string, string> = {
    lead: 'New Lead',
    requirements: 'Gathering Requirements',
    development: 'In Development',
    review: 'Under Review',
    revision: 'In Revision',
    completed: 'Completed',
};

// Simulated logged-in client — in production this comes from auth
const CURRENT_CLIENT_ID = 'client-001';

export default function ClientDashboard() {
    const { projects, invoices, isOnline, lastSyncTime } = useAppStore();

    // Filter projects for this client only
    const myProjects = projects.filter(p => p.clientId === CURRENT_CLIENT_ID);
    const activeProjects = myProjects.filter(p => p.status !== 'completed' && p.status !== 'lead');
    const completedProjects = myProjects.filter(p => p.status === 'completed');
    const myInvoices = invoices.filter(inv => inv.clientId === CURRENT_CLIENT_ID);
    const pendingAmount = myInvoices.filter(i => i.status !== 'paid').reduce((s, i) => s + (i.totalAmount || 0), 0);

    // All ongoing projects across the agency (just names + status for client visibility)
    const ongoingProjects = projects.filter(p => p.status !== 'completed' && p.status !== 'lead');

    return (
        <div className={styles.dashboard}>
            {/* Welcome Banner */}
            <div className={styles.welcomeBanner}>
                <div className={styles.welcomeContent}>
                    <h1 className={styles.welcomeTitle}>
                        Welcome back, <span className="gradient-text">Rajesh</span> 👋
                    </h1>
                    <p className={styles.welcomeSubtitle}>
                        Here&apos;s the latest on your projects
                    </p>
                    {!isOnline && (
                        <div className={styles.offlineNote}>
                            <Clock size={14} />
                            <span>Offline mode • Last sync: {lastSyncTime || 'Unknown'}</span>
                        </div>
                    )}
                </div>
                <Link href="/portal/new-project" className={`btn btn-primary ${styles.ctaBtn}`}>
                    <Zap size={16} />
                    Start New Project
                </Link>
            </div>

            {/* Client Stats */}
            <div className={styles.statsGrid}>
                <div className={styles.statCard}>
                    <div className={`${styles.statIconWrap} ${styles.statIconProjects}`}>
                        <FolderOpen size={22} />
                    </div>
                    <div className={styles.statInfo}>
                        <span className={styles.statValue}>{myProjects.length}</span>
                        <span className={styles.statLabel}>My Projects</span>
                    </div>
                </div>

                <div className={styles.statCard}>
                    <div className={`${styles.statIconWrap} ${styles.statIconActive}`}>
                        <Clock size={22} />
                    </div>
                    <div className={styles.statInfo}>
                        <span className={styles.statValue}>{activeProjects.length}</span>
                        <span className={styles.statLabel}>In Progress</span>
                    </div>
                </div>

                <div className={styles.statCard}>
                    <div className={`${styles.statIconWrap} ${styles.statIconDone}`}>
                        <CheckCircle size={22} />
                    </div>
                    <div className={styles.statInfo}>
                        <span className={styles.statValue}>{completedProjects.length}</span>
                        <span className={styles.statLabel}>Completed</span>
                    </div>
                </div>

                <div className={styles.statCard}>
                    <div className={`${styles.statIconWrap} ${styles.statIconRevenue}`}>
                        <IndianRupee size={22} />
                    </div>
                    <div className={styles.statInfo}>
                        <span className={styles.statValue}>₹{pendingAmount > 0 ? `${(pendingAmount / 1000).toFixed(1)}K` : '0'}</span>
                        <span className={styles.statLabel}>Pending</span>
                    </div>
                    {pendingAmount > 0 && (
                        <div className={`${styles.statTrend} ${styles.trendWarning}`}>
                            <Clock size={14} />
                            <span>Due</span>
                        </div>
                    )}
                </div>
            </div>

            {/* Main Content */}
            <div className={styles.contentGrid}>
                {/* My Projects — detailed */}
                <div className={styles.section}>
                    <div className={styles.sectionHeader}>
                        <h3 className={styles.sectionTitle}>My Projects</h3>
                        <Link href="/portal/projects" className={styles.viewAll}>
                            View All <ArrowRight size={14} />
                        </Link>
                    </div>
                    <div className={styles.projectsList}>
                        {myProjects.length === 0 ? (
                            <div className={styles.emptyState}>
                                <FolderOpen size={32} />
                                <p>You don&apos;t have any projects yet.</p>
                                <Link href="/portal/new-project" className="btn btn-primary">
                                    <Zap size={14} /> Start Your First Project
                                </Link>
                            </div>
                        ) : (
                            myProjects.map((project, i) => (
                                <Link
                                    key={project.id}
                                    href={`/portal/projects/${project.id}`}
                                    className={styles.projectCard}
                                    style={{ animationDelay: `${i * 80}ms` }}
                                >
                                    <div className={styles.projectHeader}>
                                        <span className={styles.projectNumber}>{project.projectNumber}</span>
                                        <span
                                            className={styles.statusBadge}
                                            style={{
                                                background: `${STATUS_COLORS[project.status]}15`,
                                                color: STATUS_COLORS[project.status],
                                                borderColor: `${STATUS_COLORS[project.status]}30`,
                                            }}
                                        >
                                            {STATUS_LABELS[project.status]}
                                        </span>
                                    </div>
                                    <h4 className={styles.projectTitle}>{project.title}</h4>
                                    <p className={styles.projectDesc}>{project.description}</p>
                                    <div className={styles.projectMeta}>
                                        <span className={styles.projectService}>
                                            {project.service?.replace(/-/g, ' ')}
                                        </span>
                                        <span className={styles.projectDeadline}>
                                            <Calendar size={12} />
                                            Due {new Date(project.deadline).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
                                        </span>
                                    </div>
                                    <div className={styles.progressWrap}>
                                        <div className={styles.progressBar}>
                                            <div
                                                className={styles.progressFill}
                                                style={{ width: `${project.progress}%` }}
                                            />
                                        </div>
                                        <span className={styles.progressLabel}>{project.progress}%</span>
                                    </div>
                                    <div className={styles.projectActions}>
                                        <span className={styles.projectActionLink}>
                                            <Eye size={13} /> View Details
                                        </span>
                                        <span className={styles.projectActionLink}>
                                            <MessageSquare size={13} /> Message
                                        </span>
                                    </div>
                                </Link>
                            ))
                        )}
                    </div>
                </div>

                {/* Ongoing Projects Across Agency — just names + status */}
                <div className={styles.section}>
                    <div className={styles.sectionHeader}>
                        <h3 className={styles.sectionTitle}>Ongoing Projects</h3>
                        <span className={styles.sectionSubtitle}>Agency-wide</span>
                    </div>
                    <p className={styles.sectionNote}>
                        Other projects currently in progress at ProjectHub
                    </p>
                    <div className={styles.ongoingList}>
                        {ongoingProjects
                            .filter(p => p.clientId !== CURRENT_CLIENT_ID)
                            .map((project, i) => (
                                <div
                                    key={project.id}
                                    className={styles.ongoingItem}
                                    style={{ animationDelay: `${i * 60}ms` }}
                                >
                                    <div className={styles.ongoingDot} style={{ background: STATUS_COLORS[project.status] }} />
                                    <div className={styles.ongoingInfo}>
                                        <span className={styles.ongoingName}>{project.title}</span>
                                        <span className={styles.ongoingStatus}>
                                            {STATUS_LABELS[project.status]} • {project.progress}%
                                        </span>
                                    </div>
                                </div>
                            ))}
                        {ongoingProjects.filter(p => p.clientId !== CURRENT_CLIENT_ID).length === 0 && (
                            <p className={styles.emptyNote}>No other ongoing projects right now.</p>
                        )}
                    </div>

                    {/* Quick Actions */}
                    <div className={styles.quickLinksSection}>
                        <h4 className={styles.quickLinksTitle}>Quick Actions</h4>
                        <div className={styles.quickLinks}>
                            <Link href="/portal/invoices" className={styles.quickLink}>
                                <Receipt size={16} />
                                <span>View Invoices</span>
                                <ExternalLink size={12} />
                            </Link>
                            <Link href="/portal/messages" className={styles.quickLink}>
                                <MessageSquare size={16} />
                                <span>Messages</span>
                                <ExternalLink size={12} />
                            </Link>
                            <Link href="/portal/new-project" className={styles.quickLink}>
                                <Zap size={16} />
                                <span>New Project</span>
                                <ExternalLink size={12} />
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
