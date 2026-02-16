'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useAppStore } from '@/store';
import type { Project, ProjectStatus } from '@/types';
import {
    LayoutGrid, List, Plus, Search, Filter, SlidersHorizontal,
    ArrowUpRight, Clock, MoreHorizontal, ChevronDown
} from 'lucide-react';
import styles from './projects.module.css';

const KANBAN_COLUMNS: { id: ProjectStatus; title: string; color: string }[] = [
    { id: 'lead', title: 'Lead', color: '#8B5CF6' },
    { id: 'requirements', title: 'Requirements', color: '#3B82F6' },
    { id: 'development', title: 'Development', color: '#06B6D4' },
    { id: 'review', title: 'Review', color: '#F59E0B' },
    { id: 'revision', title: 'Revision', color: '#EF4444' },
    { id: 'completed', title: 'Completed', color: '#10B981' },
];

export default function ProjectsPage() {
    const { projects, activeView, setActiveView, updateProjectStatus } = useAppStore();
    const [filterStatus, setFilterStatus] = useState<string>('all');
    const [searchQuery, setSearchQuery] = useState('');

    const filteredProjects = projects.filter((p) => {
        const matchesStatus = filterStatus === 'all' || p.status === filterStatus;
        const matchesSearch = p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            p.clientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
            p.projectNumber.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesStatus && matchesSearch;
    });

    const getColumnProjects = (status: ProjectStatus) =>
        filteredProjects.filter((p) => p.status === status);

    const handleDragStart = (e: React.DragEvent, projectId: string) => {
        e.dataTransfer.setData('projectId', projectId);
    };

    const handleDrop = (e: React.DragEvent, status: ProjectStatus) => {
        e.preventDefault();
        const projectId = e.dataTransfer.getData('projectId');
        if (projectId) {
            updateProjectStatus(projectId, status);
        }
    };

    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault();
    };

    return (
        <div className={styles.page}>
            {/* Header */}
            <div className={styles.header}>
                <div>
                    <h1 className={styles.title}>Projects</h1>
                    <p className={styles.subtitle}>{projects.length} total projects</p>
                </div>
                <div className={styles.headerActions}>
                    <div className={styles.viewToggle}>
                        <button
                            className={`${styles.viewBtn} ${activeView === 'kanban' ? styles.viewActive : ''}`}
                            onClick={() => setActiveView('kanban')}
                        >
                            <LayoutGrid size={16} />
                            <span className="hide-mobile">Kanban</span>
                        </button>
                        <button
                            className={`${styles.viewBtn} ${activeView === 'table' ? styles.viewActive : ''}`}
                            onClick={() => setActiveView('table')}
                        >
                            <List size={16} />
                            <span className="hide-mobile">Table</span>
                        </button>
                    </div>
                    <Link href="/portal/new-project" className="btn btn-primary">
                        <Plus size={16} /> New Project
                    </Link>
                </div>
            </div>

            {/* Filters */}
            <div className={styles.filters}>
                <div className={styles.searchWrap}>
                    <Search size={16} />
                    <input
                        type="text"
                        placeholder="Search projects..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className={styles.searchInput}
                    />
                </div>
                <div className={styles.filterChips}>
                    <button
                        className={`${styles.chip} ${filterStatus === 'all' ? styles.chipActive : ''}`}
                        onClick={() => setFilterStatus('all')}
                    >
                        All
                    </button>
                    {KANBAN_COLUMNS.map((col) => (
                        <button
                            key={col.id}
                            className={`${styles.chip} ${filterStatus === col.id ? styles.chipActive : ''}`}
                            onClick={() => setFilterStatus(col.id)}
                            style={filterStatus === col.id ? { borderColor: col.color, color: col.color } : {}}
                        >
                            {col.title}
                        </button>
                    ))}
                </div>
            </div>

            {/* Kanban View */}
            {activeView === 'kanban' && (
                <div className={styles.kanban}>
                    {KANBAN_COLUMNS.map((column) => {
                        const colProjects = getColumnProjects(column.id);
                        return (
                            <div
                                key={column.id}
                                className={styles.kanbanColumn}
                                onDrop={(e) => handleDrop(e, column.id)}
                                onDragOver={handleDragOver}
                            >
                                <div className={styles.columnHeader}>
                                    <div className={styles.columnDot} style={{ background: column.color }} />
                                    <h3 className={styles.columnTitle}>{column.title}</h3>
                                    <span className={styles.columnCount}>{colProjects.length}</span>
                                </div>
                                <div className={styles.columnBody}>
                                    {colProjects.map((project) => (
                                        <KanbanCard
                                            key={project.id}
                                            project={project}
                                            color={column.color}
                                            onDragStart={handleDragStart}
                                        />
                                    ))}
                                    {colProjects.length === 0 && (
                                        <div className={styles.emptyColumn}>
                                            <p>No projects</p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}

            {/* Table View */}
            {activeView === 'table' && (
                <div className={styles.tableWrap}>
                    <table className={styles.table}>
                        <thead>
                            <tr>
                                <th>#</th>
                                <th>Client</th>
                                <th>Service</th>
                                <th>Status</th>
                                <th>Budget</th>
                                <th>Progress</th>
                                <th>Deadline</th>
                                <th></th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredProjects.map((project) => {
                                const col = KANBAN_COLUMNS.find((c) => c.id === project.status);
                                return (
                                    <tr key={project.id}>
                                        <td>
                                            <Link href={`/portal/projects/${project.id}`} className={styles.tableLink}>
                                                <span className={styles.tableNumber}>{project.projectNumber}</span>
                                                <span className={styles.tableTitle}>{project.title}</span>
                                            </Link>
                                        </td>
                                        <td>{project.clientName}</td>
                                        <td className={styles.capitalize}>{project.service.replace('-', ' ')}</td>
                                        <td>
                                            <span
                                                className={styles.tableBadge}
                                                style={{
                                                    background: `${col?.color}15`,
                                                    color: col?.color,
                                                    borderColor: `${col?.color}30`,
                                                }}
                                            >
                                                {project.status}
                                            </span>
                                        </td>
                                        <td>₹{project.budget.toLocaleString('en-IN')}</td>
                                        <td>
                                            <div className={styles.tableProgress}>
                                                <div className={styles.tableProgressBar}>
                                                    <div
                                                        className={styles.tableProgressFill}
                                                        style={{ width: `${project.progress}%` }}
                                                    />
                                                </div>
                                                <span>{project.progress}%</span>
                                            </div>
                                        </td>
                                        <td>{new Date(project.deadline).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}</td>
                                        <td>
                                            <Link href={`/portal/projects/${project.id}`} className={styles.tableAction}>
                                                <ArrowUpRight size={14} />
                                            </Link>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}

function KanbanCard({
    project,
    color,
    onDragStart,
}: {
    project: Project;
    color: string;
    onDragStart: (e: React.DragEvent, id: string) => void;
}) {
    return (
        <Link
            href={`/portal/projects/${project.id}`}
            className={styles.kanbanCard}
            draggable
            onDragStart={(e) => onDragStart(e, project.id)}
        >
            <div className={styles.cardTop}>
                <span className={styles.cardNumber}>{project.projectNumber}</span>
                {project.priority === 'high' || project.priority === 'urgent' ? (
                    <div className={styles.priorityDot} style={{ background: project.priority === 'urgent' ? '#EF4444' : '#F59E0B' }} />
                ) : null}
            </div>
            <h4 className={styles.cardTitle}>{project.title}</h4>
            <div className={styles.cardClient}>
                <div className={styles.clientAvatar}>
                    {project.clientName.charAt(0)}
                </div>
                <span>{project.clientName}</span>
            </div>
            <div className={styles.cardFooter}>
                <span className={styles.cardService}>{project.service.replace('-', ' ')}</span>
                <div className={styles.cardDeadline}>
                    <Clock size={12} />
                    {new Date(project.deadline).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
                </div>
            </div>
            <div className={styles.cardProgress}>
                <div className={styles.cardProgressBar}>
                    <div className={styles.cardProgressFill} style={{ width: `${project.progress}%`, background: color }} />
                </div>
            </div>
        </Link>
    );
}
