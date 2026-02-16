'use client';

import { useState } from 'react';
import { useAppStore } from '@/store';
import { FolderOpen, Search, Filter, MoreVertical, Clock, CheckCircle, AlertCircle } from 'lucide-react';
import styles from './admin-projects.module.css';

const STATUS_COLORS: Record<string, string> = {
    lead: '#8B5CF6', requirements: '#3B82F6', development: '#06B6D4',
    review: '#F59E0B', revision: '#EF4444', completed: '#10B981',
};

export default function AdminProjectsPage() {
    const [filter, setFilter] = useState('all');
    const [search, setSearch] = useState('');
    const { projects } = useAppStore();

    const filtered = projects.filter(p => {
        const matchesStatus = filter === 'all' || p.status === filter;
        const matchesSearch = p.title.toLowerCase().includes(search.toLowerCase()) ||
            p.clientName.toLowerCase().includes(search.toLowerCase());
        return matchesStatus && matchesSearch;
    });

    return (
        <div className={styles.page}>
            <div className={styles.header}>
                <div>
                    <h1 className={styles.title}><FolderOpen size={24} /> All Projects</h1>
                    <p className={styles.subtitle}>Manage and track all client projects</p>
                </div>
                <button className="btn btn-primary">New Project</button>
            </div>

            <div className={styles.controls}>
                <div className={styles.searchWrap}>
                    <Search size={18} className={styles.searchIcon} />
                    <input
                        type="text"
                        placeholder="Search projects or clients..."
                        className={styles.searchInput}
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>
                <div className={styles.filterWrap}>
                    <Filter size={18} className={styles.filterIcon} />
                    <select
                        className={styles.filterSelect}
                        value={filter}
                        onChange={(e) => setFilter(e.target.value)}
                    >
                        <option value="all">All Status</option>
                        <option value="development">Development</option>
                        <option value="lead">Lead</option>
                        <option value="completed">Completed</option>
                    </select>
                </div>
            </div>

            <div className={styles.tableCard}>
                <table className={styles.table}>
                    <thead>
                        <tr>
                            <th>Project</th>
                            <th>Client</th>
                            <th>Status</th>
                            <th>Progress</th>
                            <th>Budget</th>
                            <th>Deadline</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filtered.map((project) => (
                            <tr key={project.id}>
                                <td>
                                    <div className={styles.projectName}>{project.title}</div>
                                    <div className={styles.projectId}>{project.projectNumber}</div>
                                </td>
                                <td>
                                    <div className={styles.clientName}>{project.clientName}</div>
                                </td>
                                <td>
                                    <span className={styles.statusBadge} style={{
                                        backgroundColor: `${STATUS_COLORS[project.status]}20`,
                                        color: STATUS_COLORS[project.status]
                                    }}>
                                        {project.status}
                                    </span>
                                </td>
                                <td>
                                    <div className={styles.progressBar}>
                                        <div className={styles.progressFill} style={{ width: `${project.progress}%`, backgroundColor: STATUS_COLORS[project.status] }} />
                                    </div>
                                    <span className={styles.progressText}>{project.progress}%</span>
                                </td>
                                <td className={styles.amount}>₹{(project.budget / 1000).toFixed(1)}k</td>
                                <td>{new Date(project.deadline).toLocaleDateString()}</td>
                                <td>
                                    <button className={styles.actionBtn}><MoreVertical size={16} /></button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
