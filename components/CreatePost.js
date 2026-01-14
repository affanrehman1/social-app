'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function CreatePost({ currentUserId }) {
    const [content, setContent] = useState('');
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!content.trim()) return;

        setLoading(true);
        try {
            const res = await fetch('/api/posts', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ content, author: currentUserId }),
            });

            if (res.ok) {
                setContent('');
                router.refresh();
            }
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    if (!currentUserId) return null;

    return (
        <form onSubmit={handleSubmit} className="card">
            <textarea
                className="input"
                placeholder="What's on your mind?"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                rows={3}
                style={{ resize: 'none' }}
            />
            <div style={{ textAlign: 'right' }}>
                <button type="submit" className="btn" disabled={loading}>
                    {loading ? 'Posting...' : 'Post'}
                </button>
            </div>
        </form>
    );
}
