import dbConnect from '@/lib/mongodb';
import { Post } from '@/models';
import { NextResponse } from 'next/server';

export async function POST(request, { params }) {
    await dbConnect();
    const { id } = await params;
    const { userId } = await request.json();

    try {
        const post = await Post.findById(id);
        if (!post) {
            return NextResponse.json({ success: false, error: 'Post not found' }, { status: 404 });
        }

        const isLiked = post.likes.some(uid => uid.toString() === userId);

        if (isLiked) {
            post.likes = post.likes.filter(uid => uid.toString() !== userId);
        } else {
            post.likes.push(userId);
        }

        await post.save();
        return NextResponse.json({ success: true, data: post });
    } catch (error) {
        return NextResponse.json({ success: false, error: error.message }, { status: 400 });
    }
}
