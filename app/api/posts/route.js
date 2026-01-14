import dbConnect from '@/lib/mongodb';
import { Post } from '@/models';
import { NextResponse } from 'next/server';

export async function GET() {
    await dbConnect();
    try {
        const posts = await Post.find({}).populate('author').sort({ createdAt: -1 });
        return NextResponse.json({ success: true, data: posts });
    } catch (error) {
        return NextResponse.json({ success: false, error: error.message }, { status: 400 });
    }
}

export async function POST(request) {
    await dbConnect();
    try {
        const body = await request.json();
        const post = await Post.create(body);
        await post.populate('author');
        return NextResponse.json({ success: true, data: post }, { status: 201 });
    } catch (error) {
        return NextResponse.json({ success: false, error: error.message }, { status: 400 });
    }
}
