'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { AVATAR_OPTIONS } from '@/lib/constants';

export default function ProfileSetup() {
    const [username, setUsername] = useState('');
    const [selectedAvatar, setSelectedAvatar] = useState(AVATAR_OPTIONS[0]);
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    useEffect(() => {
        // Try to recover username from local storage
        const storedUser = localStorage.getItem('currentUser');
        if (storedUser) {
            try {
                const parsed = JSON.parse(storedUser);
                if (parsed.username) setUsername(parsed.username);
            } catch (e) {
                console.error(e);
            }
        }
    }, []);

    const handleCreateUser = async () => {
        if (!username.trim()) return alert('Please enter a username');

        setLoading(true);
        try {
            const res = await fetch('/api/users', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username, avatar: selectedAvatar }),
            });
            const data = await res.json();

            if (data.success) {
                // Update local storage with the NEW valid user
                localStorage.setItem('currentUser', JSON.stringify(data.data));
                // Dispatch event to update sidebar
                window.dispatchEvent(new Event('user-login'));
                // Redirect to the new profile
                router.push(`/profile/${data.data._id}`);
            } else {
                alert(data.error || 'Failed to create profile');
            }
        } catch (error) {
            console.error(error);
            alert('An error occurred');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="card" style={{ maxWidth: '500px', margin: '40px auto', textAlign: 'center' }}>
            <h2 style={{ marginBottom: '20px' }}>Setup Profile</h2>
            <p style={{ marginBottom: '20px', color: 'var(--text-secondary)' }}>
                Your profile was not found in the database. <br />
                Please select an avatar to restore it.
            </p>

            <div style={{ marginBottom: '20px' }}>
                <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', justifyContent: 'center', maxHeight: '200px', overflowY: 'auto' }}>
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
                <label className="text-sm" style={{ display: 'block', marginBottom: '5px', textAlign: 'left' }}>Username</label>
                <input
                    type="text"
                    className="input"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="Username"
                />
            </div>

            <button onClick={handleCreateUser} className="btn" style={{ width: '100%' }} disabled={loading}>
                {loading ? 'Saving...' : 'Save Profile'}
            </button>
        </div>
    );
}
