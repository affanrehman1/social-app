'use client';

import { useState } from 'react';
import { AVATAR_OPTIONS } from '@/lib/constants';
import { useRouter } from 'next/navigation';

export default function EditProfileModal({ user, onClose }) {
    const [bio, setBio] = useState(user.bio || '');
    const [selectedAvatar, setSelectedAvatar] = useState(user.avatar);
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const handleSave = async () => {
        setLoading(true);
        try {
            const res = await fetch(`/api/users/${user._id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ bio, avatar: selectedAvatar }),
            });

            if (res.ok) {
                const data = await res.json();
                // Update local storage if editing current user
                const storedUser = localStorage.getItem('currentUser');
                if (storedUser) {
                    const parsed = JSON.parse(storedUser);
                    if (parsed._id === user._id) {
                        localStorage.setItem('currentUser', JSON.stringify(data.data));
                    }
                }
                router.refresh();
                onClose();
            }
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async () => {
        if (!confirm('Are you sure you want to delete your account? This action cannot be undone and will delete all your posts.')) {
            return;
        }

        setLoading(true);
        try {
            const res = await fetch(`/api/users/${user._id}`, {
                method: 'DELETE',
            });

            if (res.ok) {
                localStorage.removeItem('currentUser');
                window.dispatchEvent(new Event('user-login'));
                router.push('/login');
            } else {
                alert('Failed to delete account');
            }
        } catch (error) {
            console.error(error);
            alert('An error occurred');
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
                maxWidth: '500px',
                maxHeight: '90vh',
                overflowY: 'auto',
                backgroundColor: 'var(--surface)',
                border: '1px solid var(--border)',
                borderRadius: '16px',
                padding: '32px',
                boxShadow: '0 20px 40px rgba(0,0,0,0.4)'
            }}>
                <h2 style={{ marginBottom: '24px', fontSize: '1.5rem', fontWeight: '700', color: 'var(--text)' }}>Edit Profile</h2>

                <div style={{ marginBottom: '32px' }}>
                    <label className="text-sm" style={{ display: 'block', marginBottom: '12px', fontWeight: '500', color: 'var(--text-secondary)' }}>Change Avatar</label>
                    <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', justifyContent: 'center' }}>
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
                                    border: selectedAvatar === avatar ? '3px solid var(--primary)' : '3px solid var(--surface-hover)',
                                    transition: 'all 0.2s',
                                    transform: selectedAvatar === avatar ? 'scale(1.1)' : 'scale(1)'
                                }}
                            />
                        ))}
                    </div>
                </div>

                <div style={{ marginBottom: '32px' }}>
                    <label className="text-sm" style={{ display: 'block', marginBottom: '8px', fontWeight: '500', color: 'var(--text-secondary)' }}>Bio</label>
                    <textarea
                        className="input"
                        rows={4}
                        value={bio}
                        onChange={(e) => setBio(e.target.value)}
                        placeholder="Tell us about yourself..."
                        style={{
                            resize: 'none',
                            backgroundColor: 'var(--background)',
                            border: '1px solid var(--border)',
                            color: 'var(--text)',
                            borderRadius: '8px',
                            padding: '12px'
                        }}
                    />
                </div>

                <div className="flex-between">
                    <button
                        onClick={handleDelete}
                        className="btn"
                        style={{
                            backgroundColor: 'rgba(239, 68, 68, 0.1)',
                            border: '1px solid var(--danger)',
                            color: 'var(--danger)',
                            fontWeight: '600'
                        }}
                        disabled={loading}
                    >
                        Delete Account
                    </button>

                    <div className="flex" style={{ gap: '12px' }}>
                        <button
                            onClick={onClose}
                            className="btn"
                            style={{
                                backgroundColor: 'transparent',
                                border: '1px solid var(--border)',
                                color: 'var(--text-secondary)',
                                fontWeight: '500'
                            }}
                        >
                            Cancel
                        </button>
                        <button
                            onClick={handleSave}
                            className="btn"
                            disabled={loading}
                            style={{
                                backgroundColor: 'var(--primary)',
                                color: 'black',
                                fontWeight: '600'
                            }}
                        >
                            {loading ? 'Saving...' : 'Save Changes'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
