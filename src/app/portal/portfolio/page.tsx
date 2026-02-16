'use client';

import { useAppStore } from '@/store';
import { ExternalLink, Tag, Eye, Heart, Layers } from 'lucide-react';
import styles from './portfolio.module.css';
import Image from 'next/image';

export default function PortfolioPage() {
    const { portfolioItems } = useAppStore();
    return (
        <div className={styles.page}>
            <div className={styles.header}>
                <div>
                    <h1 className={styles.title}><Layers size={24} /> Our Work Showcase</h1>
                    <p className={styles.subtitle}>Explore our latest projects and success stories.</p>
                </div>
            </div>

            <div className={styles.grid}>
                {portfolioItems.map((item, i) => (
                    <div key={item.id} className={styles.card} style={{ animationDelay: `${i * 100}ms` }}>
                        <div className={styles.imageWrap}>
                            <Image
                                src={item.image}
                                alt={item.title}
                                fill
                                className={styles.image}
                            />
                            <div className={styles.imageOverlay}>
                                <a href={item.liveUrl} target="_blank" rel="noopener noreferrer" className={styles.previewBtn}>
                                    <ExternalLink size={18} /> Live Preview
                                </a>
                            </div>
                        </div>

                        <div className={styles.content}>
                            <div className={styles.meta}>
                                <span className={styles.client}>{item.client}</span>
                                <span className={styles.date}>{item.date}</span>
                            </div>
                            <h3 className={styles.cardTitle}>{item.title}</h3>
                            <p className={styles.description}>{item.description}</p>

                            <div className={styles.tags}>
                                {item.tags.map(tag => (
                                    <span key={tag} className={styles.tag}><Tag size={10} /> {tag}</span>
                                ))}
                            </div>

                            <div className={styles.footer}>
                                <div className={styles.stat}><Eye size={14} /> {item.stats.views}</div>
                                <div className={styles.stat}><Heart size={14} /> {item.stats.likes}</div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
