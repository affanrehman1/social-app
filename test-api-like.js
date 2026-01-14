const BASE_URL = 'http://localhost:3000';

async function test() {
    try {
        // 1. Create User
        console.log('Creating user...');
        const userRes = await fetch(`${BASE_URL}/api/users`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username: `test_user_${Date.now()}` })
        });
        const userData = await userRes.json();
        if (!userData.success) throw new Error('Failed to create user: ' + userData.error);
        const user = userData.data;
        console.log('User created:', user._id);

        // 2. Create Post
        console.log('Creating post...');
        const postRes = await fetch(`${BASE_URL}/api/posts`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ content: 'Test post', author: user._id })
        });
        const postData = await postRes.json();
        if (!postData.success) throw new Error('Failed to create post: ' + postData.error);
        const post = postData.data;
        console.log('Post created:', post._id);

        // 3. Like Post
        console.log('Liking post...');
        const likeRes = await fetch(`${BASE_URL}/api/posts/${post._id}/like`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ userId: user._id })
        });
        const likeData = await likeRes.json();
        if (!likeData.success) throw new Error('Failed to like post: ' + likeData.error);
        console.log('Like response data:', likeData.data.likes);

        // 4. Verify Persistence (Fetch post again)
        console.log('Verifying persistence...');
        // Wait a bit to ensure DB write (though await should handle it)
        await new Promise(r => setTimeout(r, 1000));

        const verifyRes = await fetch(`${BASE_URL}/api/posts`);
        const verifyData = await verifyRes.json();
        const verifiedPost = verifyData.data.find(p => p._id === post._id);

        console.log('Verified Post Likes:', verifiedPost.likes);

        // Check if user ID is in likes array (handling populated or unpopulated)
        const isLiked = verifiedPost.likes.some(l => {
            const id = typeof l === 'object' ? l._id : l;
            return id === user._id;
        });

        if (isLiked) {
            console.log('✅ SUCCESS: Like persisted!');
        } else {
            console.error('❌ FAILURE: Like NOT persisted.');
        }

    } catch (e) {
        console.error('Error:', e);
    }
}

test();
