'use client';

import { useEffect, useState } from 'react';
import PostCard from './PostCard';

export default function ClientProfileFeed({ posts }) {
    const [currentUserId, setCurrentUserId] = useState(null);

    useEffect(() => {
        const storedUser = localStorage.getItem('currentUser');
        if (storedUser) {
            setCurrentUserId(JSON.parse(storedUser)._id);
        }
    }, []);

    return (
        <div>
            {posts.map(post => (
                <PostCard key={post._id} post={post} currentUserId={currentUserId} />
            ))}
            {posts.length === 0 && (
                <p className="text-sm">This user hasn't posted anything yet.</p>
            )}
        </div>
    );
}
