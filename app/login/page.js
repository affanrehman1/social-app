'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function Login() {
    const [users, setUsers] = useState([]);
    const router = useRouter();

    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        const res = await fetch('/api/users');
        const data = await res.json();
        if (data.success) {
            setUsers(data.data);
        }
    };

    const handleLogin = (user) => {
        localStorage.setItem('currentUser', JSON.stringify(user));
        // Dispatch event for Sidebar
        window.dispatchEvent(new Event('user-login'));
        router.push('/');
        router.refresh();
    };

    return (
        <main>
            <h1 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '20px' }}>Login</h1>

            <div className="card" style={{ marginBottom: '20px' }}>
                <p style={{ marginBottom: '15px' }}>Select an existing user to login as:</p>

                <div style={{ display: 'grid', gap: '10px' }}>
                    {users.map(user => (
                        <div key={user._id} className="flex-between" style={{
                            padding: '10px',
                            border: '1px solid var(--border)',
                            borderRadius: '8px',
                            backgroundColor: 'var(--background)'
                        }}>
                            <div className="flex">
                                <img src={user.avatar} alt="avatar" className="avatar" />
                                <span style={{ fontWeight: 'bold' }}>{user.username}</span>
                            </div>
                            <button onClick={() => handleLogin(user)} className="btn" style={{ padding: '5px 15px' }}>
                                Login
                            </button>
                        </div>
                    ))}
                    {users.length === 0 && (
                        <div style={{ textAlign: 'center', padding: '20px', color: 'var(--text-secondary)' }}>
                            No users found. Please create an account.
                        </div>
                    )}
                </div>
            </div>

            <div style={{ textAlign: 'center' }}>
                <p className="text-sm">
                    Don't have an account? <Link href="/signup" style={{ color: 'var(--primary)', fontWeight: 'bold' }}>Create one here</Link>
                </p>
            </div>
        </main>
    );
}
