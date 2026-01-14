const http = require('http');

function request(method, path, data) {
    return new Promise((resolve, reject) => {
        const options = {
            hostname: 'localhost',
            port: 3000,
            path: path,
            method: method,
            headers: {
                'Content-Type': 'application/json',
            },
        };

        const req = http.request(options, (res) => {
            let body = '';
            res.on('data', (chunk) => body += chunk);
            res.on('end', () => {
                try {
                    resolve(JSON.parse(body));
                } catch (e) {
                    console.log('Raw body:', body);
                    resolve(body);
                }
            });
        });

        req.on('error', (e) => reject(e));
        if (data) req.write(JSON.stringify(data));
        req.end();
    });
}

async function test() {
    try {
        console.log('1. Creating User...');
        const userRes = await request('POST', '/api/users', { username: 'http_test_user_' + Date.now() });
        if (!userRes.success) throw new Error('User create failed: ' + JSON.stringify(userRes));
        const user = userRes.data;
        console.log('User:', user._id);

        console.log('2. Creating Post...');
        const postRes = await request('POST', '/api/posts', { content: 'Test', author: user._id });
        if (!postRes.success) throw new Error('Post create failed: ' + JSON.stringify(postRes));
        const post = postRes.data;
        console.log('Post:', post._id);

        console.log('3. Liking Post...');
        const likeRes = await request('POST', `/api/posts/${post._id}/like`, { userId: user._id });
        if (!likeRes.success) throw new Error('Like failed: ' + JSON.stringify(likeRes));
        console.log('Like Result:', likeRes.data.likes);

        console.log('4. Verifying...');
        const verifyRes = await request('GET', '/api/posts');
        const verifiedPost = verifyRes.data.find(p => p._id === post._id);
        console.log('Verified Likes:', verifiedPost.likes);

        const isLiked = verifiedPost.likes.some(l => {
            const id = typeof l === 'object' ? l._id : l;
            return id === user._id;
        });

        if (isLiked) {
            console.log('SUCCESS: Like persisted.');
        } else {
            console.log('FAILURE: Like NOT persisted.');
        }

    } catch (e) {
        console.error('ERROR:', e);
    }
}

test();
