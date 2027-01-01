'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useWizardStore } from '@/store';
import { SERVICES } from '@/data/mock-data';
import type { ServiceType, PackageType } from '@/types';
import {
    Globe, ShoppingCart, Calendar, Palette, Code,
    ArrowLeft, ArrowRight, Check, Star, Zap,
    FileText, DollarSign, Clock, CheckCircle, Sparkles
} from 'lucide-react';
import styles from './wizard.module.css';

const ICONS: Record<string, React.ElementType> = {
    Globe, ShoppingCart, Calendar, Palette, Code,
};

export default function NewProjectPage() {
    const router = useRouter();
    const { wizard, setStep, setService, setPackage, updateProjectDetails, resetWizard } = useWizardStore();
    const [showSuccess, setShowSuccess] = useState(false);

    const selectedService = SERVICES.find((s) => s.id === wizard.service);

    const canProceed = () => {
        switch (wizard.step) {
            case 1: return wizard.service !== null;
            case 2: return wizard.projectDetails.title.length > 2 && wizard.package !== null;
            case 3: return true;
            case 4: return true;
            default: return false;
        }
    };

    const handleNext = () => {
        if (wizard.step < 4) {
            setStep(wizard.step + 1);
        } else {
            setShowSuccess(true);
            setTimeout(() => {
                resetWizard();
                router.push('/portal/projects');
            }, 3000);
        }
    };

    const handleBack = () => {
        if (wizard.step > 1) setStep(wizard.step - 1);
    };

    if (showSuccess) {
        return (
            <div className={styles.successScreen}>
                <div className={styles.successContent}>
                    <div className={styles.successIcon}>
                        <CheckCircle size={64} />
                    </div>
                    <h1 className={styles.successTitle}>Demo request preview complete</h1>
                    <p className={styles.successSubtitle}>
                        This is a fictional preview. No project request was sent or received.
                    </p>
                    <div className={styles.confetti}>
                        {Array.from({ length: 20 }).map((_, i) => (
                            <div key={i} className={styles.confettiPiece} style={{
                                left: `${Math.random() * 100}%`,
                                animationDelay: `${Math.random() * 2}s`,
                                backgroundColor: ['#8B5CF6', '#06B6D4', '#10B981', '#F59E0B', '#EC4899'][i % 5],
                            }} />
                        ))}
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className={styles.wizard}>
            {/* Progress */}
            <div className={styles.progressSection}>
                <div className={styles.progressSteps}>
                    {['Service', 'Details', 'Requirements', 'Review'].map((label, i) => (
                        <div key={label} className={`${styles.progressStep} ${i + 1 <= wizard.step ? styles.stepActive : ''} ${i + 1 < wizard.step ? styles.stepDone : ''}`}>
                            <div className={styles.stepDot}>
                                {i + 1 < wizard.step ? <Check size={14} /> : <span>{i + 1}</span>}
                            </div>
                            <span className={styles.stepLabel}>{label}</span>
                        </div>
                    ))}
                </div>
                <div className={styles.progressBar}>
                    <div className={styles.progressFill} style={{ width: `${(wizard.step / 4) * 100}%` }} />
                </div>
            </div>

            {/* Step 1: Service Selection */}
            {wizard.step === 1 && (
                <div className={styles.stepContent}>
                    <div className={styles.stepHeader}>
                        <h2>Choose Your Service</h2>
                        <p>Select the type of website or application you need</p>
                    </div>
                    <div className={styles.serviceGrid}>
                        {SERVICES.map((service) => {
                            const Icon = ICONS[service.icon] || Globe;
                            const isSelected = wizard.service === service.id;
                            return (
                                <button
                                    key={service.id}
                                    className={`${styles.serviceCard} ${isSelected ? styles.serviceSelected : ''}`}
                                    onClick={() => setService(service.id)}
                                >
                                    {service.popular && (
                                        <div className={styles.popularBadge}>
                                            <Star size={12} /> Most Popular
                                        </div>
                                    )}
                                    <div className={styles.serviceIcon}>
                                        <Icon size={32} />
                                    </div>
                                    <h3 className={styles.serviceName}>{service.name}</h3>
                                    <span className={styles.servicePrice}>{service.priceRange}</span>
                                    <div className={styles.serviceMeta}>
                                        <Clock size={12} /> {service.timeline}
                                    </div>
                                    <p className={styles.serviceDesc}>{service.description}</p>
                                    <ul className={styles.serviceFeatures}>
                                        {service.features.map((f) => (
                                            <li key={f}><Check size={14} /> {f}</li>
                                        ))}
                                    </ul>
                                    <div className={styles.techStack}>
                                        {service.techStack.map((t) => (
                                            <span key={t} className={styles.techPill}>{t}</span>
                                        ))}
                                    </div>
                                    {isSelected && (
                                        <div className={styles.selectedOverlay}>
                                            <CheckCircle size={28} />
                                        </div>
                                    )}
                                </button>
                            );
                        })}
                    </div>
                </div>
            )}

            {/* Step 2: Project Details */}
            {wizard.step === 2 && (
                <div className={styles.stepContent}>
                    <div className={styles.stepHeader}>
                        <h2>Project Details</h2>
                        <p>Tell us about your project and preferences</p>
                    </div>
                    <div className={styles.formGrid}>
                        <div className={styles.formSection}>
                            <h3 className={styles.formSectionTitle}><FileText size={16} /> Project Info</h3>
                            <div className="input-group">
                                <label className="input-label">Project Title *</label>
                                <input
                                    type="text"
                                    className="input"
                                    placeholder="e.g., My Business Website"
                                    value={wizard.projectDetails.title}
                                    onChange={(e) => updateProjectDetails({ title: e.target.value })}
                                    maxLength={100}
                                />
                            </div>
                            <div className="input-group">
                                <label className="input-label">Description</label>
                                <textarea
                                    className="input"
                                    placeholder="Describe your project requirements..."
                                    value={wizard.projectDetails.description}
                                    onChange={(e) => updateProjectDetails({ description: e.target.value })}
                                    maxLength={500}
                                    rows={4}
                                />
                            </div>
                        </div>

                        <div className={styles.formSection}>
                            <h3 className={styles.formSectionTitle}><Clock size={16} /> Timeline</h3>
                            <div className={styles.formRow}>
                                <div className="input-group">
                                    <label className="input-label">Start Date</label>
                                    <input
                                        type="date"
                                        className="input"
                                        value={wizard.projectDetails.startDate}
                                        onChange={(e) => updateProjectDetails({ startDate: e.target.value })}
                                    />
                                </div>
                                <div className="input-group">
                                    <label className="input-label">Deadline</label>
                                    <input
                                        type="date"
                                        className="input"
                                        value={wizard.projectDetails.deadline}
                                        onChange={(e) => updateProjectDetails({ deadline: e.target.value })}
                                    />
                                </div>
                            </div>
                        </div>

                        <div className={styles.formSection}>
                            <h3 className={styles.formSectionTitle}><DollarSign size={16} /> Package</h3>
                            <div className={styles.packageGrid}>
                                {selectedService?.packages.map((pkg) => (
                                    <button
                                        key={pkg.id}
                                        className={`${styles.packageCard} ${wizard.package === pkg.id ? styles.packageSelected : ''}`}
                                        onClick={() => {
                                            setPackage(pkg.id);
                                            updateProjectDetails({ budget: pkg.price });
                                        }}
                                    >
                                        {pkg.recommended && (
                                            <div className={styles.recommendedBadge}>
                                                <Sparkles size={12} /> Recommended
                                            </div>
                                        )}
                                        <h4 className={styles.packageName}>{pkg.name}</h4>
                                        <div className={styles.packagePrice}>
                                            {pkg.price > 0 ? `₹${pkg.price.toLocaleString('en-IN')}` : 'Custom Quote'}
                                        </div>
                                        <ul className={styles.packageFeatures}>
                                            {pkg.features.map((f) => (
                                                <li key={f}><Check size={12} /> {f}</li>
                                            ))}
                                        </ul>
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className={styles.formSection}>
                            <h3 className={styles.formSectionTitle}><Zap size={16} /> Content Status</h3>
                            <div className={styles.radioGroup}>
                                {[
                                    { value: 'ready', label: 'Content Ready', desc: 'I have all text, images, and logos' },
                                    { value: 'partial', label: 'Partially Ready', desc: 'I have some content, need help with rest' },
                                    { value: 'need-help', label: 'Need Help', desc: 'I need content creation assistance' },
                                ].map((opt) => (
                                    <label key={opt.value} className={`${styles.radioOption} ${wizard.projectDetails.contentStatus === opt.value ? styles.radioSelected : ''}`}>
                                        <input
                                            type="radio"
                                            name="contentStatus"
                                            value={opt.value}
                                            checked={wizard.projectDetails.contentStatus === opt.value}
                                            onChange={() => updateProjectDetails({ contentStatus: opt.value as 'ready' | 'partial' | 'need-help' })}
                                            className={styles.radioInput}
                                        />
                                        <div>
                                            <span className={styles.radioLabel}>{opt.label}</span>
                                            <span className={styles.radioDesc}>{opt.desc}</span>
                                        </div>
                                    </label>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Step 3: Requirements */}
            {wizard.step === 3 && (
                <div className={styles.stepContent}>
                    <div className={styles.stepHeader}>
                        <h2>Requirements</h2>
                        <p>Help us understand your specific needs</p>
                    </div>
                    <div className={styles.formGrid}>
                        <div className={styles.formSection}>
                            <h3 className={styles.formSectionTitle}>Business Information</h3>
                            <div className="input-group">
                                <label className="input-label">Business Name</label>
                                <input type="text" className="input" placeholder="Your business name" />
                            </div>
                            <div className="input-group">
                                <label className="input-label">Industry</label>
                                <input type="text" className="input" placeholder="e.g., Healthcare, Education, Retail" />
                            </div>
                            <div className="input-group">
                                <label className="input-label">Target Audience</label>
                                <textarea className="input" placeholder="Describe your target customers..." rows={3} />
                            </div>
                        </div>

                        <div className={styles.formSection}>
                            <h3 className={styles.formSectionTitle}>Design Preferences</h3>
                            <div className="input-group">
                                <label className="input-label">Color Preferences</label>
                                <input type="text" className="input" placeholder="e.g., Blue and white, Modern dark theme" />
                            </div>
                            <div className="input-group">
                                <label className="input-label">Reference Websites</label>
                                <textarea className="input" placeholder="Share URLs of websites you like..." rows={3} />
                            </div>
                            <div className="input-group">
                                <label className="input-label">Style Preference</label>
                                <div className={styles.styleCards}>
                                    {['Minimal', 'Modern', 'Professional', 'Creative', 'Bold'].map((style) => (
                                        <button key={style} className={styles.styleCard}>{style}</button>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className={styles.formSection}>
                            <h3 className={styles.formSectionTitle}>Features Needed</h3>
                            <div className={styles.checkboxGrid}>
                                {[
                                    'Contact Form', 'Live Chat', 'Blog', 'Newsletter',
                                    'Social Media Feed', 'Photo Gallery', 'Video Integration', 'Testimonials',
                                    'FAQ Section', 'Analytics', 'Multi-language', 'WhatsApp Button',
                                ].map((feature) => (
                                    <label key={feature} className={styles.checkboxItem}>
                                        <input type="checkbox" className={styles.checkbox} />
                                        <span>{feature}</span>
                                    </label>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Step 4: Review */}
            {wizard.step === 4 && (
                <div className={styles.stepContent}>
                    <div className={styles.stepHeader}>
                        <h2>Review & Submit</h2>
                        <p>Review your project details before submission</p>
                    </div>
                    <div className={styles.reviewGrid}>
                        <div className={styles.reviewMain}>
                            <div className={styles.reviewSection}>
                                <h3>Service</h3>
                                <div className={styles.reviewCard}>
                                    <span className={styles.reviewLabel}>Selected Service</span>
                                    <span className={styles.reviewValue}>{selectedService?.name}</span>
                                </div>
                                <div className={styles.reviewCard}>
                                    <span className={styles.reviewLabel}>Package</span>
                                    <span className={styles.reviewValue}>
                                        {selectedService?.packages.find((p) => p.id === wizard.package)?.name}
                                    </span>
                                </div>
                            </div>
                            <div className={styles.reviewSection}>
                                <h3>Project Details</h3>
                                <div className={styles.reviewCard}>
                                    <span className={styles.reviewLabel}>Title</span>
                                    <span className={styles.reviewValue}>{wizard.projectDetails.title || 'Not specified'}</span>
                                </div>
                                <div className={styles.reviewCard}>
                                    <span className={styles.reviewLabel}>Description</span>
                                    <span className={styles.reviewValue}>{wizard.projectDetails.description || 'Not specified'}</span>
                                </div>
                                <div className={styles.reviewCard}>
                                    <span className={styles.reviewLabel}>Timeline</span>
                                    <span className={styles.reviewValue}>
                                        {wizard.projectDetails.startDate || 'TBD'} → {wizard.projectDetails.deadline || 'TBD'}
                                    </span>
                                </div>
                            </div>
                        </div>
                        <div className={styles.reviewSidebar}>
                            <div className={styles.pricingSummary}>
                                <h3>Payment Summary</h3>
                                <div className={styles.priceRow}>
                                    <span>Subtotal</span>
                                    <span>₹{wizard.projectDetails.budget.toLocaleString('en-IN')}</span>
                                </div>
                                <div className={styles.priceRow}>
                                    <span>GST (18%)</span>
                                    <span>₹{Math.round(wizard.projectDetails.budget * 0.18).toLocaleString('en-IN')}</span>
                                </div>
                                <div className={`${styles.priceRow} ${styles.priceTotal}`}>
                                    <span>Total</span>
                                    <span className="gradient-text">
                                        ₹{Math.round(wizard.projectDetails.budget * 1.18).toLocaleString('en-IN')}
                                    </span>
                                </div>
                                <div className={styles.priceRow}>
                                    <span>Due Now (50%)</span>
                                    <span>₹{Math.round(wizard.projectDetails.budget * 1.18 * 0.5).toLocaleString('en-IN')}</span>
                                </div>
                                <div className={styles.termsSection}>
                                    <label className={styles.termCheck}>
                                        <input type="checkbox" />
                                        <span>I agree to the terms and conditions</span>
                                    </label>
                                    <label className={styles.termCheck}>
                                        <input type="checkbox" />
                                        <span>I understand this is a demo; no payment is made</span>
                                    </label>
                                    <label className={styles.termCheck}>
                                        <input type="checkbox" />
                                        <span>I agree to the delivery timeline</span>
                                    </label>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Navigation */}
            <div className={styles.wizardNav}>
                {wizard.step > 1 && (
                    <button className="btn btn-secondary" onClick={handleBack}>
                        <ArrowLeft size={16} /> Back
                    </button>
                )}
                <div className={styles.navSpacer} />
                <button
                    className="btn btn-primary btn-lg"
                    onClick={handleNext}
                    disabled={!canProceed()}
                >
                    {wizard.step === 4 ? (
                        <>Preview Demo Request <CheckCircle size={16} /></>
                    ) : (
                        <>Next Step <ArrowRight size={16} /></>
                    )}
                </button>
            </div>
        </div>
    );
}
