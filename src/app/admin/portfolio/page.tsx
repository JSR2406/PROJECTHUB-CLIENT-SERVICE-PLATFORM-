'use client';

import { useState, useRef } from 'react';
import { useAppStore } from '@/store';
import { Plus, Edit, Trash2, ExternalLink, Image as ImageIcon, X, Upload } from 'lucide-react';
import styles from './admin-portfolio.module.css';
import Image from 'next/image';
import { uploadFile, createPortfolioItem, deletePortfolioItem } from '@/services/database';

export default function AdminPortfolioPage() {
    const { portfolioItems, setPortfolioItems } = useAppStore();
    const [isAdding, setIsAdding] = useState(false);
    const [newItem, setNewItem] = useState({
        title: '', description: '', image: '', liveUrl: '', client: '', tags: ''
    });
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleDelete = async (id: string) => {
        if (confirm('Are you sure you want to delete this item?')) {
            await deletePortfolioItem(id);
            setPortfolioItems(portfolioItems.filter(i => i.id !== id));
        }
    };

    const handleImageSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files?.[0]) {
            const file = e.target.files[0];
            const url = await uploadFile(file);
            if (url) {
                setNewItem({ ...newItem, image: url });
            } else {
                alert('Backend (Supabase) not configured. Using placeholder.');
                setNewItem({ ...newItem, image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=800' });
            }
        }
    };

    const handleAdd = async (e: React.FormEvent) => {
        e.preventDefault();
        const item = {
            id: `port-${Date.now()}`,
            title: newItem.title,
            description: newItem.description,
            image: newItem.image,
            liveUrl: newItem.liveUrl,
            client: newItem.client,
            tags: newItem.tags.split(',').map(t => t.trim()),
            date: new Date().toISOString().split('T')[0],
            stats: { views: '0', likes: 0 }
        };
        await createPortfolioItem(item);
        setPortfolioItems([item, ...portfolioItems]);
        setIsAdding(false);
        setNewItem({ title: '', description: '', image: '', liveUrl: '', client: '', tags: '' });
    };

    const items = portfolioItems;

    return (
        <div className={styles.page}>
            <div className={styles.header}>
                <div>
                    <h1 className={styles.title}>Portfolio Management</h1>
                    <p className={styles.subtitle}>Manage your showcase projects ({items.length})</p>
                </div>
                <button
                    className="btn btn-primary"
                    onClick={() => setIsAdding(true)}
                >
                    <Plus size={18} /> Add Project
                </button>
            </div>

            {/* Add Modal / Form Overlay */}
            {isAdding && (
                <div className={styles.modalOverlay}>
                    <div className={styles.modal}>
                        <div className={styles.modalHeader}>
                            <h3>Add New Project</h3>
                            <button onClick={() => setIsAdding(false)}><X size={20} /></button>
                        </div>
                        <form onSubmit={handleAdd} className={styles.form}>
                            <div className={styles.inputGroup}>
                                <label>Project Title</label>
                                <input
                                    required
                                    value={newItem.title}
                                    onChange={e => setNewItem({ ...newItem, title: e.target.value })}
                                    placeholder="e.g. Luxe Interiors"
                                />
                            </div>
                            <div className={styles.inputGroup}>
                                <label>Client Name</label>
                                <input
                                    required
                                    value={newItem.client}
                                    onChange={e => setNewItem({ ...newItem, client: e.target.value })}
                                    placeholder="e.g. Luxe Interiors Ltd"
                                />
                            </div>
                            <div className={styles.inputGroup}>
                                <label>Description</label>
                                <textarea
                                    required
                                    value={newItem.description}
                                    onChange={e => setNewItem({ ...newItem, description: e.target.value })}
                                    placeholder="Brief description of the project..."
                                />
                            </div>
                            <div className={styles.inputGroup}>
                                <label>Cover Image</label>
                                <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                                    <input
                                        required
                                        readOnly
                                        value={newItem.image}
                                        placeholder="Upload image..."
                                        style={{ flex: 1, background: 'var(--bg-secondary)', border: '1px solid var(--border-primary)', padding: '8px', borderRadius: '4px' }}
                                    />
                                    <input
                                        type="file"
                                        ref={fileInputRef}
                                        onChange={handleImageSelect}
                                        style={{ display: 'none' }}
                                        accept="image/*"
                                    />
                                    <button
                                        type="button"
                                        className="btn btn-secondary"
                                        onClick={() => fileInputRef.current?.click()}
                                        title="Upload to Supabase"
                                    >
                                        <Upload size={16} />
                                    </button>
                                </div>
                            </div>
                            <div className={styles.inputGroup}>
                                <label>Live Preview URL</label>
                                <input
                                    required
                                    value={newItem.liveUrl}
                                    onChange={e => setNewItem({ ...newItem, liveUrl: e.target.value })}
                                    placeholder="https://..."
                                />
                            </div>
                            <div className={styles.inputGroup}>
                                <label>Tags (comma separated)</label>
                                <input
                                    value={newItem.tags}
                                    onChange={e => setNewItem({ ...newItem, tags: e.target.value })}
                                    placeholder="React, Design, 3D"
                                />
                            </div>
                            <div className={styles.modalActions}>
                                <button type="button" className="btn btn-ghost" onClick={() => setIsAdding(false)}>Cancel</button>
                                <button type="submit" className="btn btn-primary">Add Project</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            <div className={styles.list}>
                {items.map((item) => (
                    <div key={item.id} className={styles.itemRow}>
                        <div className={styles.itemImage}>
                            {item.image ? (
                                <Image src={item.image} alt={item.title} width={60} height={40} className={styles.thumb} />
                            ) : (
                                <div className={styles.noImage}><ImageIcon size={16} /></div>
                            )}
                        </div>
                        <div className={styles.itemInfo}>
                            <h3 className={styles.itemTitle}>{item.title}</h3>
                            <span className={styles.itemClient}>{item.client}</span>
                        </div>
                        <div className={styles.itemMeta}>
                            <span className={styles.itemDate}>{item.date}</span>
                            <div className={styles.itemTags}>
                                {item.tags.slice(0, 2).map(t => <span key={t} className={styles.tag}>{t}</span>)}
                                {item.tags.length > 2 && <span className={styles.tag}>+{item.tags.length - 2}</span>}
                            </div>
                        </div>
                        <div className={styles.itemActions}>
                            <a href={item.liveUrl} target="_blank" rel="noopener noreferrer" className={styles.iconBtn} title="View Live">
                                <ExternalLink size={16} />
                            </a>
                            <button className={styles.iconBtn} title="Edit">
                                <Edit size={16} />
                            </button>
                            <button className={`${styles.iconBtn} ${styles.btnDelete}`} onClick={() => handleDelete(item.id)} title="Delete">
                                <Trash2 size={16} />
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
