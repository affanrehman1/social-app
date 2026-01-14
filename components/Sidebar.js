'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function Sidebar() {
    const pathname = usePathname();
    const [currentUserId, setCurrentUserId] = useState(null);

    useEffect(() => {
        const checkUser = () => {
            const storedUser = localStorage.getItem('currentUser');
            if (storedUser) {
                try {
                    const user = JSON.parse(storedUser);
                    // Check if ID is a valid MongoDB ObjectId (24 hex chars)
                    if (user._id && /^[0-9a-fA-F]{24}$/.test(user._id)) {
                        setCurrentUserId(user._id);
                    } else {
                        // Invalid/Legacy ID - clear it
                        console.warn('Detected legacy user ID, clearing session');
                        localStorage.removeItem('currentUser');
                        setCurrentUserId(null);
                    }
                } catch (e) {
                    localStorage.removeItem('currentUser');
                    setCurrentUserId(null);
                }
            } else {
                setCurrentUserId(null);
            }
        };

        checkUser();
        // Listen for custom event for immediate updates without navigation
        window.addEventListener('user-login', checkUser);
        return () => window.removeEventListener('user-login', checkUser);
    }, [pathname]); // Re-check on navigation

    const isActive = (path) => pathname === path;

    const username = currentUserId ? JSON.parse(localStorage.getItem('currentUser') || '{}').username : '';

    if (pathname === '/login') return null;

    return (
        <aside style={{
            width: '260px',
            padding: '24px',
            borderRight: '1px solid var(--border)',
            height: '100vh',
            position: 'sticky',
            top: 0,
            display: 'flex',
            flexDirection: 'column',
            backgroundColor: 'var(--background)'
        }}>
            <div style={{ marginBottom: '40px', paddingLeft: '8px' }}>
                <h1 style={{
                    fontSize: '1.5rem',
                    fontWeight: '700',
                    letterSpacing: '-0.5px',
                    color: 'var(--primary)'
                }}>
                    MiniSocial
                </h1>
            </div>

            <nav style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <Link
                    href="/"
                    className={`sidebar-link ${isActive('/') ? 'active' : ''}`}
                >
                    <span style={{ fontSize: '1.2rem', marginRight: '12px' }}>🏠</span> Home
                </Link>

                <Link
                    href={currentUserId ? `/profile/${currentUserId}` : '/login'}
                    className={`sidebar-link ${isActive(currentUserId ? `/profile/${currentUserId}` : '/login') && pathname.includes('profile') ? 'active' : ''}`}
                >
                    <span style={{ fontSize: '1.2rem', marginRight: '12px' }}>👤</span> Profile
                </Link>

                {!currentUserId && (
                    <Link
                        href="/login"
                        className={`sidebar-link ${isActive('/login') ? 'active' : ''}`}
                    >
                        <span style={{ fontSize: '1.2rem', marginRight: '12px' }}>🔐</span> Login
                    </Link>
                )}
            </nav>

            {currentUserId && (
                <div style={{ marginTop: 'auto', paddingTop: '20px', borderTop: '1px solid var(--border)' }}>
                    <div style={{ marginBottom: '16px', padding: '12px', backgroundColor: 'var(--surface)', borderRadius: '12px', border: '1px solid var(--border)' }}>
                        <div className="text-xs" style={{ marginBottom: '4px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Logged in as</div>
                        <div style={{ fontWeight: '600', color: 'var(--text)' }}>{username}</div>
                    </div>
                    <button
                        onClick={() => {
                            localStorage.removeItem('currentUser');
                            window.dispatchEvent(new Event('user-login'));
                            window.location.href = '/login';
                        }}
                        className="btn"
                        style={{ width: '100%', backgroundColor: 'var(--surface-hover)', color: 'var(--text)', border: '1px solid var(--border)' }}
                    >
                        Logout
                    </button>
                </div>
            )}
        </aside>
    );
}
