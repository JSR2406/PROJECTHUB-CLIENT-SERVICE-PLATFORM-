import Link from 'next/link';
import { isDemo } from '@/services/data-policy';
export default function Entry() {
    return (
        <main style={{ maxWidth: 660, margin: '80px auto', padding: 24 }}>
            <h1>{isDemo ? 'Explore ProjectHub demo' : 'Client access unavailable'}</h1>
            <p>{isDemo
                ? 'Fictional sample accounts only. These views are not authentication, and no client, payment or message data is transmitted.'
                : 'Live sign-in and tenant authorization are not enabled. No credentials are accepted and no real data is loaded.'}</p>
            {isDemo && <div style={{ display: 'flex', gap: 16, margin: '24px 0' }}>
                <Link className="btn btn-primary" href="/portal">Open client demo</Link>
                <Link className="btn btn-secondary" href="/admin">Open admin demo</Link>
            </div>}
            <Link href="/">Return home</Link>
        </main>
    );
}
