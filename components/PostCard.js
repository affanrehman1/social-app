'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function PostCard({ post, currentUserId }) {
    const [likes, setLikes] = useState(post.likes.length);
    const [isLiked, setIsLiked] = useState(post.likes.some(id => id.toString() === currentUserId));

    useEffect(() => {
        setLikes(post.likes.length);
        setIsLiked(post.likes.some(id => id.toString() === currentUserId));
    }, [post.likes, currentUserId]);

    const handleLike = async () => {
        if (!currentUserId) return alert('Please login to like');

        // Optimistic update
        setLikes(prev => isLiked ? prev - 1 : prev + 1);
        setIsLiked(!isLiked);

        try {
            const res = await fetch(`/api/posts/${post._id}/like`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ userId: currentUserId }),
            });
            const data = await res.json();

            if (data.success) {
                // Update state with the ACTUAL data from the database
                setLikes(data.data.likes.length);
                setIsLiked(data.data.likes.some(id => id.toString() === currentUserId));
            } else {
                console.error('[PostCard] Like failed:', data.error);
                // Revert on failure
                setLikes(prev => isLiked ? prev + 1 : prev - 1);
                setIsLiked(!isLiked);
            }
        } catch (error) {
            console.error('[PostCard] Like error:', error);
            // Revert on error
            setLikes(prev => isLiked ? prev + 1 : prev - 1);
            setIsLiked(!isLiked);
        }
    };

    return (
        <div className="card" style={{ padding: '24px', border: '1px solid var(--border)', backgroundColor: 'var(--surface)', borderRadius: '16px' }}>
            <div className="flex-between" style={{ marginBottom: '16px' }}>
                <Link href={`/profile/${post.author._id}`} className="flex" style={{ gap: '12px' }}>
                    <img
                        src={post.author.avatar}
                        alt="avatar"
                        className="avatar"
                        style={{ width: '48px', height: '48px', border: '2px solid var(--surface-hover)' }}
                    />
                    <div>
                        <div style={{ fontWeight: '600', fontSize: '1rem', color: 'var(--text)' }}>{post.author.username}</div>
                        <div className="text-sm" style={{ fontSize: '0.85rem' }}>{new Date(post.createdAt).toLocaleDateString()}</div>
                    </div>
                </Link>
            </div>
            <p style={{ marginBottom: '20px', fontSize: '1rem', lineHeight: '1.6', color: 'var(--text-secondary)' }}>{post.content}</p>
            <div className="flex">
                <button
                    onClick={handleLike}
                    className="btn"
                    style={{
                        backgroundColor: isLiked ? 'rgba(239, 68, 68, 0.1)' : 'transparent',
                        border: isLiked ? '1px solid var(--danger)' : '1px solid var(--border)',
                        color: isLiked ? 'var(--danger)' : 'var(--text-secondary)',
                        padding: '8px 16px',
                        borderRadius: '20px',
                        fontSize: '0.9rem',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px'
                    }}
                >
                    <span style={{ fontSize: '1.1rem' }}>{isLiked ? '❤️' : '🤍'}</span>
                    <span style={{ fontWeight: '500' }}>{likes}</span>
                </button>
            </div>
        </div>
    );
}
