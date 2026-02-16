'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Zap, Mail, Lock, Eye, EyeOff, ArrowRight, Chrome } from 'lucide-react';
import styles from './auth.module.css';

export default function LoginPage() {
    const router = useRouter();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        // Demo login logic
        setTimeout(() => {
            if (email === 'admin@projecthub.in' && password === 'admin123') {
                localStorage.setItem('ph_user', JSON.stringify({ role: 'admin', name: 'Janmejay Singh', email }));
                router.push('/admin');
            } else if (email && password) {
                localStorage.setItem('ph_user', JSON.stringify({ role: 'client', name: email.split('@')[0], email }));
                router.push('/portal');
            } else {
                setError('Please enter your email and password');
            }
            setLoading(false);
        }, 800);
    };

    const handleGoogleLogin = () => {
        // In production, redirect to Google OAuth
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
                    <h1 className={styles.authTitle}>Welcome Back</h1>
                    <p className={styles.authSubtitle}>Sign in to your ProjectHub account</p>
                </div>

                {error && <div className={styles.errorMsg}>{error}</div>}

                <form onSubmit={handleLogin} className={styles.authForm}>
                    <div className={styles.inputGroup}>
                        <label className={styles.inputLabel}>Email</label>
                        <div className={styles.inputWrap}>
                            <Mail size={16} className={styles.inputIcon} />
                            <input
                                type="email"
                                className={styles.input}
                                placeholder="you@example.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>
                    </div>

                    <div className={styles.inputGroup}>
                        <label className={styles.inputLabel}>Password</label>
                        <div className={styles.inputWrap}>
                            <Lock size={16} className={styles.inputIcon} />
                            <input
                                type={showPassword ? 'text' : 'password'}
                                className={styles.input}
                                placeholder="Enter your password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                            <button
                                type="button"
                                className={styles.togglePassword}
                                onClick={() => setShowPassword(!showPassword)}
                            >
                                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                            </button>
                        </div>
                    </div>

                    <button type="submit" className={`btn btn-primary ${styles.authBtn}`} disabled={loading}>
                        {loading ? 'Signing in...' : 'Sign In'} <ArrowRight size={16} />
                    </button>
                </form>

                <div className={styles.divider}>
                    <span>or continue with</span>
                </div>

                <button className={styles.googleBtn} onClick={handleGoogleLogin}>
                    <Chrome size={18} />
                    Sign in with Google
                </button>

                <div className={styles.authFooter}>
                    <p>Don&apos;t have an account? <Link href="/register" className={styles.authLink}>Register</Link></p>
                    <p className={styles.altOption}>
                        Or submit your project via{' '}
                        <a
                            href="https://forms.google.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className={styles.authLink}
                        >
                            Google Form
                        </a>
                    </p>
                </div>

                {/* Demo Credentials */}
                <div className={styles.demoBox}>
                    <span className={styles.demoLabel}>Demo Credentials</span>
                    <div className={styles.demoCreds}>
                        <div className={styles.demoCred}>
                            <strong>Admin:</strong> admin@projecthub.in / admin123
                        </div>
                        <div className={styles.demoCred}>
                            <strong>Client:</strong> any email / any password
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
