'use client';

import { useAppStore } from '@/store';
import {
    BarChart3, TrendingUp, IndianRupee, Users, FolderOpen,
    CheckCircle, Clock, AlertTriangle, ArrowUpRight
} from 'lucide-react';
import styles from './analytics.module.css';

export default function AdminAnalyticsPage() {
    const { projects, invoices, clients } = useAppStore();

    const totalRevenue = invoices.filter(i => i.status === 'paid').reduce((s, i) => s + (i.totalAmount || 0), 0);
    const pendingRevenue = invoices.filter(i => i.status !== 'paid' && i.status !== 'cancelled').reduce((s, i) => s + (i.totalAmount || 0), 0);
    const activeProjects = projects.filter(p => p.status !== 'completed' && p.status !== 'lead').length;
    const completedProjects = projects.filter(p => p.status === 'completed').length;
    const totalClients = clients.length;

    const statusCounts = projects.reduce((acc, p) => {
        acc[p.status] = (acc[p.status] || 0) + 1;
        return acc;
    }, {} as Record<string, number>);

    const serviceCounts = projects.reduce((acc, p) => {
        const name = (p.service || 'other').replace(/-/g, ' ');
        acc[name] = (acc[name] || 0) + 1;
        return acc;
    }, {} as Record<string, number>);

    const monthlyRevenue = [
        { month: 'Oct', amount: 12000 },
        { month: 'Nov', amount: 18500 },
        { month: 'Dec', amount: 25000 },
        { month: 'Jan', amount: 38350 },
        { month: 'Feb', amount: totalRevenue },
    ];
    const maxRevenue = Math.max(...monthlyRevenue.map(m => m.amount), 1);

    const STATUS_COLORS: Record<string, string> = {
        lead: '#8B5CF6', requirements: '#3B82F6', development: '#06B6D4',
        review: '#F59E0B', revision: '#EF4444', completed: '#10B981',
    };

    return (
        <div className={styles.page}>
            <div className={styles.header}>
                <div>
                    <h1 className={styles.title}><BarChart3 size={24} /> Analytics Dashboard</h1>
                    <p className={styles.subtitle}>Business performance overview</p>
                </div>
            </div>

            {/* Key Metrics */}
            <div className={styles.metricsGrid}>
                <div className={styles.metricCard}>
                    <div className={`${styles.metricIcon} ${styles.metricGreen}`}><IndianRupee size={22} /></div>
                    <div className={styles.metricInfo}>
                        <span className={styles.metricValue}>₹{(totalRevenue / 1000).toFixed(1)}K</span>
                        <span className={styles.metricLabel}>Total Revenue</span>
                    </div>
                    <div className={styles.metricTrend}><ArrowUpRight size={14} /> +18%</div>
                </div>
                <div className={styles.metricCard}>
                    <div className={`${styles.metricIcon} ${styles.metricBlue}`}><FolderOpen size={22} /></div>
                    <div className={styles.metricInfo}>
                        <span className={styles.metricValue}>{activeProjects}</span>
                        <span className={styles.metricLabel}>Active Projects</span>
                    </div>
                </div>
                <div className={styles.metricCard}>
                    <div className={`${styles.metricIcon} ${styles.metricPurple}`}><Users size={22} /></div>
                    <div className={styles.metricInfo}>
                        <span className={styles.metricValue}>{totalClients}</span>
                        <span className={styles.metricLabel}>Total Clients</span>
                    </div>
                </div>
                <div className={styles.metricCard}>
                    <div className={`${styles.metricIcon} ${styles.metricOrange}`}><Clock size={22} /></div>
                    <div className={styles.metricInfo}>
                        <span className={styles.metricValue}>₹{(pendingRevenue / 1000).toFixed(1)}K</span>
                        <span className={styles.metricLabel}>Pending Payments</span>
                    </div>
                </div>
            </div>

            <div className={styles.chartsGrid}>
                {/* Revenue Chart */}
                <div className={styles.chartCard}>
                    <h3 className={styles.chartTitle}><TrendingUp size={18} /> Monthly Revenue</h3>
                    <div className={styles.barChart}>
                        {monthlyRevenue.map((m, i) => (
                            <div key={m.month} className={styles.barCol} style={{ animationDelay: `${i * 100}ms` }}>
                                <div className={styles.barValue}>₹{(m.amount / 1000).toFixed(0)}K</div>
                                <div className={styles.barWrap}>
                                    <div className={styles.bar} style={{ height: `${(m.amount / maxRevenue) * 100}%` }} />
                                </div>
                                <span className={styles.barLabel}>{m.month}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Pipeline Status */}
                <div className={styles.chartCard}>
                    <h3 className={styles.chartTitle}><FolderOpen size={18} /> Project Pipeline</h3>
                    <div className={styles.pipelineList}>
                        {Object.entries(statusCounts).map(([status, count]) => (
                            <div key={status} className={styles.pipelineRow}>
                                <div className={styles.pipelineDot} style={{ background: STATUS_COLORS[status] }} />
                                <span className={styles.pipelineLabel}>{status.replace(/-/g, ' ')}</span>
                                <div className={styles.pipelineBarWrap}>
                                    <div className={styles.pipelineBar} style={{ width: `${(count / Math.max(projects.length, 1)) * 100}%`, background: STATUS_COLORS[status] }} />
                                </div>
                                <span className={styles.pipelineCount}>{count}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Services Breakdown */}
                <div className={styles.chartCard}>
                    <h3 className={styles.chartTitle}><CheckCircle size={18} /> Services Breakdown</h3>
                    <div className={styles.servicesList}>
                        {Object.entries(serviceCounts).map(([service, count]) => (
                            <div key={service} className={styles.serviceRow}>
                                <span className={styles.serviceLabel}>{service}</span>
                                <span className={styles.serviceCount}>{count} project{count !== 1 ? 's' : ''}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Key Performance */}
                <div className={styles.chartCard}>
                    <h3 className={styles.chartTitle}><AlertTriangle size={18} /> Quick Stats</h3>
                    <div className={styles.quickStatsList}>
                        <div className={styles.qStat}>
                            <span className={styles.qLabel}>Avg Project Value</span>
                            <span className={styles.qValue}>₹{projects.length > 0 ? (invoices.reduce((s, i) => s + (i.totalAmount || 0), 0) / projects.length / 1000).toFixed(1) : '0'}K</span>
                        </div>
                        <div className={styles.qStat}>
                            <span className={styles.qLabel}>Completion Rate</span>
                            <span className={styles.qValue}>{projects.length > 0 ? ((completedProjects / projects.length) * 100).toFixed(0) : '0'}%</span>
                        </div>
                        <div className={styles.qStat}>
                            <span className={styles.qLabel}>Avg Progress</span>
                            <span className={styles.qValue}>{projects.length > 0 ? (projects.reduce((s, p) => s + (p.progress || 0), 0) / projects.length).toFixed(0) : '0'}%</span>
                        </div>
                        <div className={styles.qStat}>
                            <span className={styles.qLabel}>Total Invoices</span>
                            <span className={styles.qValue}>{invoices.length}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
