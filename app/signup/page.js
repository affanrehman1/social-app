'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { AVATAR_OPTIONS } from '@/lib/constants';
import Link from 'next/link';

export default function Signup() {
    const [username, setUsername] = useState('');
    const [selectedAvatar, setSelectedAvatar] = useState(AVATAR_OPTIONS[0]);
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const handleLogin = (user) => {
        localStorage.setItem('currentUser', JSON.stringify(user));
        // Dispatch event for Sidebar
        window.dispatchEvent(new Event('user-login'));
        router.push('/');
        router.refresh();
    };

    const handleCreateUser = async (e) => {
        e.preventDefault();
        if (!username.trim()) return;

        setLoading(true);
        try {
            const res = await fetch('/api/users', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username, avatar: selectedAvatar }),
            });
            const data = await res.json();

            if (data.success) {
                handleLogin(data.data);
            } else {
                alert(data.error || 'Failed to create user');
            }
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <main>
            <h1 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '20px' }}>Create Account</h1>

            <div className="card">
                <form onSubmit={handleCreateUser}>
                    <div style={{ marginBottom: '20px' }}>
                        <label className="text-sm" style={{ display: 'block', marginBottom: '10px' }}>Choose an Avatar:</label>
                        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', maxHeight: '300px', overflowY: 'auto', padding: '5px' }}>
                            {AVATAR_OPTIONS.map((avatar) => (
                                <img
                                    key={avatar}
                                    src={avatar}
                                    alt="avatar option"
                                    onClick={() => setSelectedAvatar(avatar)}
                                    style={{
                                        width: '60px',
                                        height: '60px',
                                        borderRadius: '50%',
                                        cursor: 'pointer',
                                        border: selectedAvatar === avatar ? '3px solid var(--primary)' : '3px solid transparent',
                                        transition: 'all 0.2s'
                                    }}
                                />
                            ))}
                        </div>
                    </div>

                    <div style={{ marginBottom: '20px' }}>
                        <label className="text-sm" style={{ display: 'block', marginBottom: '5px' }}>Username</label>
                        <input
                            type="text"
                            className="input"
                            placeholder="Enter username"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                        />
                    </div>

                    <button type="submit" className="btn" style={{ width: '100%' }} disabled={loading}>
                        {loading ? 'Creating Account...' : 'Sign Up'}
                    </button>
                </form>
            </div>

            <div style={{ textAlign: 'center', marginTop: '20px' }}>
                <p className="text-sm">
                    Already have an account? <Link href="/login" style={{ color: 'var(--primary)', fontWeight: 'bold' }}>Login here</Link>
                </p>
            </div>
        </main>
    );
}
