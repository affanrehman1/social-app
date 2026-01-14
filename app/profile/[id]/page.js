import dbConnect from '@/lib/mongodb';
import { User, Post } from '@/models';
import ProfileHeader from '@/components/ProfileHeader';

async function getUserData(id) {
    await dbConnect();
    try {
        const user = await User.findById(id);
        if (!user) return null;

        const posts = await Post.find({ author: id }).populate('author').sort({ createdAt: -1 });

        return {
            user: JSON.parse(JSON.stringify(user)),
            posts: JSON.parse(JSON.stringify(posts))
        };
    } catch (error) {
        console.error('Error fetching profile:', error);
        return null;
    }
}

export default async function Profile({ params }) {
    const { id } = await params;
    const data = await getUserData(id);

    if (!data) {
        return <ProfileSetup />;
    }

    return (
        <main>
            <ProfileHeader user={data.user} />

            <h2 style={{ margin: '30px 0 15px' }}>Posts</h2>
            <ClientProfileFeed posts={data.posts} />
        </main>
    );
}

import ClientProfileFeed from '@/components/ClientProfileFeed';
import ProfileSetup from '@/components/ProfileSetup';
