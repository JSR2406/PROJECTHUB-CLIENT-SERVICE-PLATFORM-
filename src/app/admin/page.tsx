'use client';

import { useAppStore } from '@/store';
import {
    IndianRupee, FolderOpen, Users, TrendingUp,
    Clock, AlertTriangle, Headphones, ArrowUpRight,
    ArrowRight, Activity, PlusCircle, FileText, Settings
} from 'lucide-react';
import Link from 'next/link';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import styles from './admin-dashboard.module.css';

const COLORS = ['#8B5CF6', '#3B82F6', '#06B6D4', '#F59E0B', '#EF4444', '#10B981'];

export default function AdminDashboard() {
    const { dashboardStats, revenueData, pipelineData, projects, activities, isLoading } = useAppStore();

    const stats = dashboardStats || {
        totalProjects: projects.length,
        activeProjects: projects.filter(p => !['completed', 'lead'].includes(p.status)).length,
        completedProjects: projects.filter(p => p.status === 'completed').length,
        pendingPayments: 0,
        revenue: 0,
        newLeads: projects.filter(p => p.status === 'lead').length,
        overdueInvoices: 0,
        supportTickets: 0,
    };

    // Build PIE_DATA from real projects
    const serviceCount: Record<string, number> = {};
    projects.forEach(p => {
        const name = p.service?.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase()) || 'Other';
        serviceCount[name] = (serviceCount[name] || 0) + 1;
    });
    const PIE_DATA = Object.entries(serviceCount).map(([name, value]) => ({ name, value }));

    return (
        <div className={styles.dashboard}>
            <div className={styles.header}>
                <div>
                    <h1 className={styles.title}>Admin Dashboard</h1>
                    <p className={styles.subtitle}>
                        {isLoading ? 'Loading data...' : 'Real-time business metrics and analytics'}
                    </p>
                </div>
                <div className={styles.headerActions}>
                    <Link href="/admin/projects" className="btn btn-secondary">
                        <FolderOpen size={16} /> All Projects
                    </Link>
                    <Link href="/portal/new-project" className="btn btn-primary">
                        <PlusCircle size={16} /> New Project
                    </Link>
                </div>
            </div>

            {/* Metrics Grid */}
            <div className={styles.metricsGrid}>
                {[
                    { icon: IndianRupee, label: 'Revenue', value: `₹${(stats.revenue / 1000).toFixed(1)}K`, trend: '+18%', color: '#10B981', bg: 'rgba(16,185,129,0.12)' },
                    { icon: FolderOpen, label: 'Active Projects', value: stats.activeProjects, trend: `${stats.totalProjects} total`, color: '#8B5CF6', bg: 'rgba(139,92,246,0.12)' },
                    { icon: Users, label: 'New Leads', value: stats.newLeads, trend: 'Pending', color: '#06B6D4', bg: 'rgba(6,182,212,0.12)' },
                    { icon: IndianRupee, label: 'Pending Pay', value: `₹${(stats.pendingPayments / 1000).toFixed(1)}K`, trend: `${stats.overdueInvoices} overdue`, color: '#F59E0B', bg: 'rgba(245,158,11,0.12)' },
                    { icon: AlertTriangle, label: 'Overdue', value: stats.overdueInvoices, trend: 'Action needed', color: '#EF4444', bg: 'rgba(239,68,68,0.12)' },
                    { icon: Headphones, label: 'Support', value: stats.supportTickets, trend: 'Open', color: '#3B82F6', bg: 'rgba(59,130,246,0.12)' },
                ].map((metric) => (
                    <div key={metric.label} className={styles.metricCard}>
                        <div className={styles.metricIcon} style={{ background: metric.bg, color: metric.color }}>
                            <metric.icon size={20} />
                        </div>
                        <div className={styles.metricInfo}>
                            <span className={styles.metricValue}>{metric.value}</span>
                            <span className={styles.metricLabel}>{metric.label}</span>
                        </div>
                        <span className={styles.metricTrend} style={{ color: metric.color }}>{metric.trend}</span>
                    </div>
                ))}
            </div>

            {/* Charts */}
            <div className={styles.chartsGrid}>
                {/* Revenue Chart */}
                <div className={styles.chartCard}>
                    <div className={styles.chartHeader}>
                        <h3>Revenue (30 Days)</h3>
                        <TrendingUp size={16} className={styles.chartIcon} />
                    </div>
                    <div className={styles.chartBody}>
                        <ResponsiveContainer width="100%" height={300}>
                            <LineChart data={revenueData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.08)" />
                                <XAxis dataKey="date" tick={{ fill: '#64748B', fontSize: 11 }} tickFormatter={(v) => new Date(v).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })} />
                                <YAxis tick={{ fill: '#64748B', fontSize: 11 }} tickFormatter={(v) => `₹${v / 1000}K`} />
                                <Tooltip contentStyle={{ background: '#1e293b', border: '1px solid rgba(148,163,184,0.1)', borderRadius: '8px', fontSize: '13px' }} labelStyle={{ color: '#94A3B8' }} />
                                <Line type="monotone" dataKey="revenue" stroke="#8B5CF6" strokeWidth={3} dot={{ fill: '#8B5CF6', r: 4 }} activeDot={{ r: 6 }} />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Pipeline Chart */}
                <div className={styles.chartCard}>
                    <div className={styles.chartHeader}>
                        <h3>Project Pipeline</h3>
                        <Activity size={16} className={styles.chartIcon} />
                    </div>
                    <div className={styles.chartBody}>
                        <ResponsiveContainer width="100%" height={300}>
                            <BarChart data={pipelineData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.08)" />
                                <XAxis dataKey="stage" tick={{ fill: '#64748B', fontSize: 11 }} />
                                <YAxis tick={{ fill: '#64748B', fontSize: 11 }} />
                                <Tooltip contentStyle={{ background: '#1e293b', border: '1px solid rgba(148,163,184,0.1)', borderRadius: '8px', fontSize: '13px' }} />
                                <Bar dataKey="count" radius={[6, 6, 0, 0]}>
                                    {pipelineData.map((_, i) => (
                                        <Cell key={i} fill={COLORS[i % COLORS.length]} />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Service Breakdown */}
                <div className={styles.chartCard}>
                    <div className={styles.chartHeader}>
                        <h3>Service Breakdown</h3>
                    </div>
                    <div className={styles.chartBody}>
                        <ResponsiveContainer width="100%" height={300}>
                            <PieChart>
                                <Pie data={PIE_DATA} cx="50%" cy="50%" innerRadius={60} outerRadius={100} paddingAngle={4} dataKey="value">
                                    {PIE_DATA.map((_, i) => (
                                        <Cell key={i} fill={COLORS[i % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip contentStyle={{ background: '#1e293b', border: '1px solid rgba(148,163,184,0.1)', borderRadius: '8px', fontSize: '13px' }} />
                            </PieChart>
                        </ResponsiveContainer>
                        <div className={styles.pieLegend}>
                            {PIE_DATA.map((item, i) => (
                                <div key={item.name} className={styles.legendItem}>
                                    <div className={styles.legendDot} style={{ background: COLORS[i % COLORS.length] }} />
                                    <span>{item.name}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Quick Actions */}
                <div className={styles.chartCard}>
                    <div className={styles.chartHeader}>
                        <h3>Quick Actions</h3>
                    </div>
                    <div className={styles.quickActions}>
                        {[
                            { icon: PlusCircle, label: 'New Project', href: '/portal/new-project' },
                            { icon: Users, label: 'New Client', href: '/admin/clients' },
                            { icon: FileText, label: 'Generate Report', href: '#' },
                            { icon: Settings, label: 'System Status', href: '/admin/settings' },
                        ].map((action) => (
                            <Link key={action.label} href={action.href} className={styles.quickAction}>
                                <action.icon size={20} />
                                <span>{action.label}</span>
                                <ArrowRight size={14} />
                            </Link>
                        ))}
                    </div>

                    <div className={styles.recentActivity}>
                        <h4>Recent Activity</h4>
                        {activities.slice(0, 4).map((act) => (
                            <div key={act.id} className={styles.actItem}>
                                <div className={styles.actDot} />
                                <div className={styles.actContent}>
                                    <span className={styles.actUser}>{act.userName}</span>
                                    <span className={styles.actDesc}>{act.action}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
