import dbConnect from '@/lib/mongodb';
import { User } from '@/models';
import { NextResponse } from 'next/server';

export async function POST(request, { params }) {
    await dbConnect();
    const { id } = await params; // User to follow
    const { currentUserId } = await request.json();

    try {
        const userToFollow = await User.findById(id);
        const currentUser = await User.findById(currentUserId);

        if (!userToFollow || !currentUser) {
            return NextResponse.json({ success: false, error: 'User not found' }, { status: 404 });
        }

        const isFollowing = currentUser.following.includes(id);

        if (isFollowing) {
            currentUser.following = currentUser.following.filter(uid => uid.toString() !== id);
            userToFollow.followers = userToFollow.followers.filter(uid => uid.toString() !== currentUserId);
        } else {
            currentUser.following.push(id);
            userToFollow.followers.push(currentUserId);
        }

        await currentUser.save();
        await userToFollow.save();

        return NextResponse.json({ success: true, data: { currentUser, userToFollow } });
    } catch (error) {
        return NextResponse.json({ success: false, error: error.message }, { status: 400 });
    }
}
