'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import EditProfileModal from './EditProfileModal';
import DeleteAccountModal from './DeleteAccountModal';

export default function ProfileHeader({ user }) {
    const [currentUserId, setCurrentUserId] = useState(null);
    const [isFollowing, setIsFollowing] = useState(false);
    const [followersCount, setFollowersCount] = useState(user.followers.length);
    const [showEditModal, setShowEditModal] = useState(false);
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const router = useRouter();

    useEffect(() => {
        const storedUser = localStorage.getItem('currentUser');
        if (storedUser) {
            const parsedUser = JSON.parse(storedUser);
            setCurrentUserId(parsedUser._id);
            setIsFollowing(user.followers.includes(parsedUser._id));
        }
    }, [user.followers]);

    const handleFollow = async () => {
        if (!currentUserId) return alert('Please login to follow');

        // Optimistic update
        setIsFollowing(!isFollowing);
        setFollowersCount(prev => isFollowing ? prev - 1 : prev + 1);

        try {
            await fetch(`/api/users/${user._id}/follow`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ currentUserId }),
            });
        } catch (error) {
            // Revert
            setIsFollowing(!isFollowing);
            setFollowersCount(prev => isFollowing ? prev + 1 : prev - 1);
        }
    };

    const isOwnProfile = currentUserId && user._id && currentUserId.toString() === user._id.toString();

    return (
        <div className="card" style={{ textAlign: 'center', position: 'relative', padding: '32px', border: '1px solid var(--border)', backgroundColor: 'var(--surface)', borderRadius: '16px' }}>
            {isOwnProfile && (
                <div style={{ position: 'absolute', top: '20px', right: '20px', display: 'flex', gap: '10px' }}>
                    <button
                        onClick={() => setShowDeleteModal(true)}
                        className="btn"
                        style={{
                            padding: '8px 16px',
                            fontSize: '0.85rem',
                            backgroundColor: 'rgba(239, 68, 68, 0.1)',
                            border: '1px solid var(--danger)',
                            color: 'var(--danger)'
                        }}
                    >
                        Delete Account
                    </button>
                    <button
                        onClick={() => setShowEditModal(true)}
                        className="btn"
                        style={{
                            padding: '8px 16px',
                            fontSize: '0.85rem',
                            backgroundColor: 'var(--surface-hover)',
                            border: '1px solid var(--border)',
                            color: 'var(--text)'
                        }}
                    >
                        Edit Profile
                    </button>
                </div>
            )}

            <div
                style={{ position: 'relative', display: 'inline-block', marginBottom: '20px', cursor: isOwnProfile ? 'pointer' : 'default' }}
                onClick={() => isOwnProfile && setShowEditModal(true)}
            >
                <img
                    src={user.avatar}
                    alt="avatar"
                    className="avatar"
                    style={{
                        width: '120px',
                        height: '120px',
                        display: 'block',
                        border: isOwnProfile ? '3px solid var(--primary)' : '3px solid var(--surface-hover)',
                        boxShadow: '0 4px 20px rgba(0,0,0,0.3)'
                    }}
                />
                {isOwnProfile && (
                    <div style={{
                        position: 'absolute',
                        bottom: '5px',
                        right: '5px',
                        backgroundColor: 'var(--primary)',
                        borderRadius: '50%',
                        width: '36px',
                        height: '36px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        border: '3px solid var(--surface)',
                        color: 'black'
                    }}>
                        <span style={{ fontSize: '18px' }}>📷</span>
                    </div>
                )}
            </div>
            <h1 style={{ fontSize: '1.8rem', fontWeight: '700', marginBottom: '8px', color: 'var(--text)' }}>{user.username}</h1>
            <p className="text-sm" style={{ marginBottom: '24px', fontSize: '1rem', maxWidth: '400px', margin: '0 auto 24px' }}>{user.bio || 'No bio yet.'}</p>

            <div className="flex" style={{ justifyContent: 'center', gap: '40px', marginBottom: '24px', padding: '20px 0', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
                <div style={{ textAlign: 'center' }}>
                    <div style={{ fontWeight: '700', fontSize: '1.5rem', color: 'var(--text)' }}>{followersCount}</div>
                    <div className="text-sm" style={{ textTransform: 'uppercase', letterSpacing: '0.5px', fontSize: '0.75rem' }}>Followers</div>
                </div>
                <div style={{ textAlign: 'center' }}>
                    <div style={{ fontWeight: '700', fontSize: '1.5rem', color: 'var(--text)' }}>{user.following.length}</div>
                    <div className="text-sm" style={{ textTransform: 'uppercase', letterSpacing: '0.5px', fontSize: '0.75rem' }}>Following</div>
                </div>
            </div>

            {!isOwnProfile && currentUserId && (
                <button
                    onClick={handleFollow}
                    className="btn"
                    style={{
                        backgroundColor: isFollowing ? 'transparent' : 'var(--primary)',
                        border: isFollowing ? '1px solid var(--border)' : 'none',
                        color: isFollowing ? 'var(--text)' : 'black',
                        padding: '10px 32px',
                        fontSize: '1rem'
                    }}
                >
                    {isFollowing ? 'Unfollow' : 'Follow'}
                </button>
            )}

            {showEditModal && (
                <EditProfileModal
                    user={user}
                    onClose={() => setShowEditModal(false)}
                />
            )}

            {showDeleteModal && (
                <DeleteAccountModal
                    user={user}
                    onClose={() => setShowDeleteModal(false)}
                />
            )}
        </div>
    );
}
