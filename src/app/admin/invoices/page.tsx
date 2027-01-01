'use client';

import { useState } from 'react';
import { useAppStore } from '@/store';
import { Receipt, Search, Filter, Plus, FileText, CheckCircle, Clock, AlertTriangle } from 'lucide-react';
import styles from './admin-invoices.module.css';

const STATUS_CONFIG: Record<string, { label: string; color: string; icon: any }> = {
    paid: { label: 'Example paid (unverified)', color: 'var(--status-success)', icon: CheckCircle },
    sent: { label: 'Sent', color: 'var(--status-info)', icon: Clock },
    overdue: { label: 'Overdue', color: 'var(--status-error)', icon: AlertTriangle },
    draft: { label: 'Draft', color: 'var(--text-tertiary)', icon: FileText },
    cancelled: { label: 'Cancelled', color: 'var(--text-muted)', icon: FileText },
};

export default function AdminInvoicesPage() {
    const [filter, setFilter] = useState('all');
    const [search, setSearch] = useState('');
    const { invoices } = useAppStore();

    const filtered = invoices.filter(i => {
        const matchesStatus = filter === 'all' || i.status === filter;
        const matchesSearch = i.invoiceNumber.toLowerCase().includes(search.toLowerCase()) ||
            i.clientName.toLowerCase().includes(search.toLowerCase());
        return matchesStatus && matchesSearch;
    });

    const totalRevenue = invoices.filter(i => i.status === 'paid').reduce((acc, curr) => acc + (curr.totalAmount || 0), 0);

    return (
        <div className={styles.page}>
            <div className={styles.header}>
                <div>
                    <h1 className={styles.title}><Receipt size={24} /> All Invoices</h1>
                    <p className={styles.subtitle}>Demo billing examples (Sample paid amount: ₹{(totalRevenue / 1000).toFixed(1)}k)</p>
                </div>
                <button className="btn btn-primary" disabled><Plus size={18} /> Create Invoice</button>
            </div>

            <div className={styles.controls}>
                <div className={styles.searchWrap}>
                    <Search size={18} className={styles.searchIcon} />
                    <input
                        type="text"
                        placeholder="Search invoice # or client..."
                        className={styles.searchInput}
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>
                <select
                    className={styles.filterSelect}
                    value={filter}
                    onChange={(e) => setFilter(e.target.value)}
                >
                    <option value="all">All Status</option>
                    <option value="paid">Example paid (unverified)</option>
                    <option value="sent">Sent</option>
                    <option value="overdue">Overdue</option>
                    <option value="draft">Draft</option>
                </select>
            </div>

            <div className={styles.tableCard}>
                <table className={styles.table}>
                    <thead>
                        <tr>
                            <th>Invoice #</th>
                            <th>Client</th>
                            <th>Date</th>
                            <th>Amount</th>
                            <th>Status</th>
                            <th>Due Date</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filtered.map((invoice) => {
                            const config = STATUS_CONFIG[invoice.status];
                            const StatusIcon = config.icon;
                            return (
                                <tr key={invoice.id}>
                                    <td className={styles.invoiceId}>{invoice.invoiceNumber}</td>
                                    <td className={styles.clientName}>{invoice.clientName}</td>
                                    <td className={styles.date}>{new Date(invoice.createdAt).toLocaleDateString()}</td>
                                    <td className={styles.amount}>₹{invoice.totalAmount.toLocaleString()}</td>
                                    <td>
                                        <span className={styles.statusBadge} style={{
                                            color: config.color,
                                            backgroundColor: `${config.color}15`,
                                            borderColor: `${config.color}30`
                                        }}>
                                            <StatusIcon size={12} /> {config.label}
                                        </span>
                                    </td>
                                    <td className={styles.dueDate}>{new Date(invoice.dueDate).toLocaleDateString()}</td>
                                    <td>
                                        <button className={styles.actionBtn}>View</button>
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
