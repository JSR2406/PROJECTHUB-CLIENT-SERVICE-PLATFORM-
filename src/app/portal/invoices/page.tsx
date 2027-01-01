'use client';

import { useState } from 'react';
import { useAppStore } from '@/store';
import {
    Receipt, Download, Eye,
    CheckCircle, Clock, AlertTriangle, XCircle
} from 'lucide-react';
import styles from './invoices.module.css';

const STATUS_CONFIG: Record<string, { icon: React.ElementType; color: string; label: string }> = {
    paid: { icon: CheckCircle, color: '#10B981', label: 'Example paid (unverified)' },
    sent: { icon: Clock, color: '#3B82F6', label: 'Sent' },
    overdue: { icon: AlertTriangle, color: '#EF4444', label: 'Overdue' },
    draft: { icon: Receipt, color: '#64748B', label: 'Draft' },
    cancelled: { icon: XCircle, color: '#64748B', label: 'Cancelled' },
};

// Simulated logged-in client — in production from auth context
const CURRENT_CLIENT_ID = 'client-001';

export default function InvoicesPage() {
    const [filter, setFilter] = useState('all');
    const { invoices } = useAppStore();

    // Only show invoices for the currently logged-in client
    const myInvoices = invoices.filter(i => i.clientId === CURRENT_CLIENT_ID);
    const filtered = filter === 'all' ? myInvoices : myInvoices.filter((i) => i.status === filter);

    const totalPaid = myInvoices.filter((i) => i.status === 'paid').reduce((sum, i) => sum + i.totalAmount, 0);
    const totalPending = myInvoices.filter((i) => i.status === 'sent' || i.status === 'overdue').reduce((sum, i) => sum + i.totalAmount, 0);

    return (
        <div className={styles.page}>
            <div className={styles.header}>
                <div>
                    <h1 className={styles.title}>My Invoices</h1>
                    <p className={styles.subtitle}>{myInvoices.length} invoice{myInvoices.length !== 1 ? 's' : ''}</p>
                </div>
            </div>

            {/* Stats */}
            <div className={styles.invoiceStats}>
                <div className={styles.invoiceStat}>
                    <div className={`${styles.invoiceStatIcon} ${styles.iconPaid}`}>
                        <CheckCircle size={20} />
                    </div>
                    <div>
                        <span className={styles.invoiceStatValue}>₹{totalPaid.toLocaleString('en-IN')}</span>
                        <span className={styles.invoiceStatLabel}>Example paid amount</span>
                    </div>
                </div>
                <div className={styles.invoiceStat}>
                    <div className={`${styles.invoiceStatIcon} ${styles.iconPending}`}>
                        <Clock size={20} />
                    </div>
                    <div>
                        <span className={styles.invoiceStatValue}>₹{totalPending.toLocaleString('en-IN')}</span>
                        <span className={styles.invoiceStatLabel}>Example pending</span>
                    </div>
                </div>
                <div className={styles.invoiceStat}>
                    <div className={`${styles.invoiceStatIcon} ${styles.iconOverdue}`}>
                        <AlertTriangle size={20} />
                    </div>
                    <div>
                        <span className={styles.invoiceStatValue}>{myInvoices.filter((i) => i.status === 'overdue').length}</span>
                        <span className={styles.invoiceStatLabel}>Overdue</span>
                    </div>
                </div>
            </div>

            {/* Filters */}
            <div className={styles.filters}>
                {['all', 'paid', 'sent', 'overdue', 'draft'].map((f) => (
                    <button
                        key={f}
                        className={`${styles.filterChip} ${filter === f ? styles.filterActive : ''}`}
                        onClick={() => setFilter(f)}
                    >
                        {f === 'all' ? 'All' : STATUS_CONFIG[f]?.label || f}
                    </button>
                ))}
            </div>

            {/* Invoice List */}
            <div className={styles.invoiceList}>
                {filtered.length === 0 && (
                    <div className={styles.emptyState}>
                        <Receipt size={36} />
                        <p>No invoices found{filter !== 'all' ? ` with status "${STATUS_CONFIG[filter]?.label}"` : ''}.</p>
                    </div>
                )}
                {filtered.map((invoice, i) => {
                    const config = STATUS_CONFIG[invoice.status];
                    const Icon = config.icon;
                    return (
                        <div key={invoice.id} className={styles.invoiceCard} style={{ animationDelay: `${i * 60}ms` }}>
                            <div className={styles.invoiceLeft}>
                                <div className={styles.invoiceIcon} style={{ background: `${config.color}15`, color: config.color }}>
                                    <Icon size={18} />
                                </div>
                                <div className={styles.invoiceInfo}>
                                    <div className={styles.invoiceHeader}>
                                        <span className={styles.invoiceNumber}>{invoice.invoiceNumber}</span>
                                        <span className={styles.invoiceBadge} style={{ background: `${config.color}15`, color: config.color, borderColor: `${config.color}30` }}>
                                            {config.label}
                                        </span>
                                    </div>
                                    <span className={styles.invoiceProject}>{invoice.projectTitle}</span>
                                </div>
                            </div>
                            <div className={styles.invoiceRight}>
                                <div className={styles.invoiceAmount}>
                                    <span className={styles.amount}>₹{invoice.totalAmount.toLocaleString('en-IN')}</span>
                                    <span className={styles.invoiceDue}>
                                        Due {new Date(invoice.dueDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
                                    </span>
                                </div>
                                <div className={styles.invoiceActions}>
                                    <button className="btn btn-ghost btn-icon" title="View">
                                        <Eye size={16} />
                                    </button>
                                    <button className="btn btn-ghost btn-icon" title="Download">
                                        <Download size={16} />
                                    </button>
                                    {(invoice.status === 'sent' || invoice.status === 'overdue') && (
                                        <button className="btn btn-primary btn-sm">Pay Now</button>
                                    )}
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
