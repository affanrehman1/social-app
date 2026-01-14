import dbConnect from '@/lib/mongodb';
import { User, Post } from '@/models';
import { NextResponse } from 'next/server';

export async function PUT(request, { params }) {
    await dbConnect();
    const { id } = await params;
    const body = await request.json();

    try {
        const user = await User.findById(id);
        if (!user) {
            return NextResponse.json({ success: false, error: 'User not found' }, { status: 404 });
        }

        // Update fields
        if (body.avatar) user.avatar = body.avatar;
        if (body.bio !== undefined) user.bio = body.bio;

        await user.save();

        return NextResponse.json({ success: true, data: user });
    } catch (error) {
        return NextResponse.json({ success: false, error: error.message }, { status: 400 });
    }
}

export async function DELETE(request, { params }) {
    await dbConnect();
    const { id } = await params;
    console.log(`[DELETE] Attempting to delete user: ${id}`);

    try {
        const user = await User.findById(id);
        if (!user) {
            console.log(`[DELETE] User not found: ${id}`);
            return NextResponse.json({ success: false, error: 'User not found' }, { status: 404 });
        }

        // Delete all posts by this user
        const deletePostsResult = await Post.deleteMany({ author: id });
        console.log(`[DELETE] Deleted posts for user ${id}:`, deletePostsResult);

        // Remove this user's likes from ALL posts
        const updateLikesResult = await Post.updateMany(
            { likes: id },
            { $pull: { likes: id } }
        );
        console.log(`[DELETE] Removed likes for user ${id}:`, updateLikesResult);

        // Delete the user
        const deleteUserResult = await User.findByIdAndDelete(id);
        console.log(`[DELETE] Deleted user ${id}:`, deleteUserResult);

        return NextResponse.json({ success: true, message: 'Account deleted successfully' });
    } catch (error) {
        console.error(`[DELETE] Error deleting user ${id}:`, error);
        return NextResponse.json({ success: false, error: error.message }, { status: 400 });
    }
}
