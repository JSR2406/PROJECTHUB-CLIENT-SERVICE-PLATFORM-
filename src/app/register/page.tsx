'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Zap, Mail, Lock, Eye, EyeOff, ArrowRight, Chrome, User, Phone, Building } from 'lucide-react';
import styles from '../login/auth.module.css';

export default function RegisterPage() {
    const router = useRouter();
    const [form, setForm] = useState({
        name: '', email: '', phone: '', company: '', password: '', confirmPassword: ''
    });
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [agreed, setAgreed] = useState(false);

    const update = (field: string, value: string) => setForm(prev => ({ ...prev, [field]: value }));

    const handleRegister = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        if (form.password !== form.confirmPassword) {
            setError('Passwords do not match');
            return;
        }
        if (!agreed) {
            setError('Please agree to the terms and conditions');
            return;
        }
        setLoading(true);
        setTimeout(() => {
            localStorage.setItem('ph_user', JSON.stringify({
                role: 'client', name: form.name, email: form.email, phone: form.phone, company: form.company
            }));
            router.push('/portal');
        }, 1000);
    };

    const handleGoogleRegister = () => {
        localStorage.setItem('ph_user', JSON.stringify({ role: 'client', name: 'Google User', email: 'user@gmail.com' }));
        router.push('/portal');
    };

    return (
        <div className={styles.authPage}>
            <div className={styles.authGlow1} />
            <div className={styles.authGlow2} />
            <div className={styles.authCard}>
                <div className={styles.authBrand}>
                    <div className={styles.logoIcon}>
                        <Zap size={28} />
                    </div>
                    <h1 className={styles.authTitle}>Create Account</h1>
                    <p className={styles.authSubtitle}>Register to start your project with ProjectHub</p>
                </div>

                {error && <div className={styles.errorMsg}>{error}</div>}

                <form onSubmit={handleRegister} className={styles.authForm}>
                    <div className={styles.inputRow}>
                        <div className={styles.inputGroup}>
                            <label className={styles.inputLabel}>Full Name</label>
                            <div className={styles.inputWrap}>
                                <User size={16} className={styles.inputIcon} />
                                <input type="text" className={styles.input} placeholder="Your full name" value={form.name} onChange={(e) => update('name', e.target.value)} required />
                            </div>
                        </div>
                        <div className={styles.inputGroup}>
                            <label className={styles.inputLabel}>Phone</label>
                            <div className={styles.inputWrap}>
                                <Phone size={16} className={styles.inputIcon} />
                                <input type="tel" className={styles.input} placeholder="+91 XXXXX XXXXX" value={form.phone} onChange={(e) => update('phone', e.target.value)} />
                            </div>
                        </div>
                    </div>

                    <div className={styles.inputGroup}>
                        <label className={styles.inputLabel}>Email</label>
                        <div className={styles.inputWrap}>
                            <Mail size={16} className={styles.inputIcon} />
                            <input type="email" className={styles.input} placeholder="you@example.com" value={form.email} onChange={(e) => update('email', e.target.value)} required />
                        </div>
                    </div>

                    <div className={styles.inputGroup}>
                        <label className={styles.inputLabel}>Company / Business (optional)</label>
                        <div className={styles.inputWrap}>
                            <Building size={16} className={styles.inputIcon} />
                            <input type="text" className={styles.input} placeholder="Your business name" value={form.company} onChange={(e) => update('company', e.target.value)} />
                        </div>
                    </div>

                    <div className={styles.inputRow}>
                        <div className={styles.inputGroup}>
                            <label className={styles.inputLabel}>Password</label>
                            <div className={styles.inputWrap}>
                                <Lock size={16} className={styles.inputIcon} />
                                <input type={showPassword ? 'text' : 'password'} className={styles.input} placeholder="Create a password" value={form.password} onChange={(e) => update('password', e.target.value)} required />
                                <button type="button" className={styles.togglePassword} onClick={() => setShowPassword(!showPassword)}>
                                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                                </button>
                            </div>
                        </div>
                        <div className={styles.inputGroup}>
                            <label className={styles.inputLabel}>Confirm Password</label>
                            <div className={styles.inputWrap}>
                                <Lock size={16} className={styles.inputIcon} />
                                <input type="password" className={styles.input} placeholder="Repeat password" value={form.confirmPassword} onChange={(e) => update('confirmPassword', e.target.value)} required />
                            </div>
                        </div>
                    </div>

                    <div className={styles.termsCheck}>
                        <input type="checkbox" id="terms" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} />
                        <label htmlFor="terms" className={styles.termsLabel}>
                            I agree to the <Link href="#" className={styles.authLink}>Terms of Service</Link> and <Link href="#" className={styles.authLink}>Privacy Policy</Link>
                        </label>
                    </div>

                    <button type="submit" className={`btn btn-primary ${styles.authBtn}`} disabled={loading}>
                        {loading ? 'Creating account...' : 'Create Account'} <ArrowRight size={16} />
                    </button>
                </form>

                <div className={styles.divider}><span>or</span></div>

                <button className={styles.googleBtn} onClick={handleGoogleRegister}>
                    <Chrome size={18} /> Register with Google
                </button>

                <div className={styles.authFooter}>
                    <p>Already have an account? <Link href="/login" className={styles.authLink}>Sign In</Link></p>
                    <p className={styles.altOption}>
                        Prefer no registration? Submit via{' '}
                        <a href="https://forms.google.com" target="_blank" rel="noopener noreferrer" className={styles.authLink}>Google Form</a>
                        {' '}and we&apos;ll create your account.
                    </p>
                </div>
            </div>
        </div>
    );
}
