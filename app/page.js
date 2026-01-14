import dbConnect from '@/lib/mongodb';
import { Post } from '@/models';
import Link from 'next/link';

// Force dynamic rendering to ensure posts are always up to date
export const dynamic = 'force-dynamic';

async function getPosts() {
    await dbConnect();
    try {
        const posts = await Post.find({}).populate('author').sort({ createdAt: -1 });
        return JSON.parse(JSON.stringify(posts));
    } catch (error) {
        console.error('Error fetching posts:', error);
        return [];
    }
}

export default async function Home() {
    const posts = await getPosts();

    return (
        <main>
            <div style={{ marginBottom: '20px' }}>
                <h1 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '10px' }}>Feed</h1>
                <p className="text-sm">Welcome to MiniSocial</p>
            </div>

            <ClientFeedWrapper posts={posts} />
        </main>
    );
}

import ClientFeedWrapper from '@/components/ClientFeedWrapper';
