'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function DeleteAccountModal({ user, onClose }) {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const router = useRouter();

    const handleDelete = async () => {
        setLoading(true);
        setError(null);
        try {
            const res = await fetch(`/api/users/${user._id}`, {
                method: 'DELETE',
            });

            if (res.ok) {
                localStorage.removeItem('currentUser');
                window.dispatchEvent(new Event('user-login'));
                router.push('/login');
            } else {
                const data = await res.json();
                setError(data.error || 'Failed to delete account');
            }
        } catch (err) {
            console.error(err);
            setError(err.message || 'An unexpected error occurred');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{
            position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
            backgroundColor: 'rgba(0,0,0,0.8)',
            backdropFilter: 'blur(5px)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            zIndex: 1000
        }}>
            <div className="card" style={{
                width: '90%',
                maxWidth: '400px',
                backgroundColor: 'var(--surface)',
                border: '1px solid var(--border)',
                borderRadius: '16px',
                padding: '32px',
                boxShadow: '0 20px 40px rgba(0,0,0,0.4)',
                textAlign: 'center'
            }}>
                <h2 style={{ marginBottom: '16px', fontSize: '1.5rem', fontWeight: '700', color: 'var(--text)' }}>Delete Account?</h2>
                <p style={{ marginBottom: '24px', color: 'var(--text-secondary)' }}>
                    Are you sure you want to delete your account? This action cannot be undone and will delete all your posts.
                </p>

                {error && (
                    <div style={{
                        backgroundColor: 'rgba(239, 68, 68, 0.1)',
                        border: '1px solid var(--danger)',
                        color: 'var(--danger)',
                        padding: '12px',
                        borderRadius: '8px',
                        marginBottom: '24px',
                        fontSize: '0.9rem'
                    }}>
                        {error}
                    </div>
                )}

                <div className="flex" style={{ gap: '12px', justifyContent: 'center' }}>
                    <button
                        onClick={onClose}
                        className="btn"
                        style={{
                            backgroundColor: 'transparent',
                            border: '1px solid var(--border)',
                            color: 'var(--text-secondary)',
                            fontWeight: '500',
                            flex: 1
                        }}
                        disabled={loading}
                    >
                        Cancel
                    </button>
                    <button
                        onClick={handleDelete}
                        className="btn"
                        style={{
                            backgroundColor: 'var(--danger)',
                            color: 'white',
                            fontWeight: '600',
                            flex: 1
                        }}
                        disabled={loading}
                    >
                        {loading ? 'Deleting...' : 'Delete'}
                    </button>
                </div>
            </div>
        </div>
    );
}
