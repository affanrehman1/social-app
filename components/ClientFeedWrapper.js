'use client';

import { useEffect, useState } from 'react';
import PostCard from './PostCard';
import CreatePost from './CreatePost';

export default function ClientFeedWrapper({ posts }) {
    const [currentUserId, setCurrentUserId] = useState(null);

    useEffect(() => {
        const storedUser = localStorage.getItem('currentUser');
        if (storedUser) {
            try {
                const user = JSON.parse(storedUser);
                if (user._id && /^[0-9a-fA-F]{24}$/.test(user._id)) {
                    setCurrentUserId(user._id);
                } else {
                    localStorage.removeItem('currentUser');
                    setCurrentUserId(null);
                }
            } catch (e) {
                localStorage.removeItem('currentUser');
                setCurrentUserId(null);
            }
        }
    }, []);

    return (
        <>
            {currentUserId && <CreatePost currentUserId={currentUserId} />}

            <div style={{ marginTop: '20px' }}>
                {posts.map(post => (
                    <PostCard key={post._id} post={post} currentUserId={currentUserId} />
                ))}
                {posts.length === 0 && (
                    <div style={{ textAlign: 'center', padding: '40px', color: 'var(--text-secondary)' }}>
                        No posts yet. Be the first to post!
                    </div>
                )}
            </div>
        </>
    );
}
