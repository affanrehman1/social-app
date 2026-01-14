import fs from 'fs';
import path from 'path';

const DB_FILE = path.join(process.cwd(), 'data', 'db.json');

// Ensure data directory and file exist
if (!fs.existsSync(path.dirname(DB_FILE))) {
    fs.mkdirSync(path.dirname(DB_FILE), { recursive: true });
}

function readDb() {
    if (!fs.existsSync(DB_FILE)) {
        const initialData = {
            users: [
                {
                    _id: 'user_1',
                    username: 'Alice',
                    bio: 'Loves coding and coffee',
                    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alice',
                    followers: [],
                    following: [],
                    createdAt: new Date().toISOString(),
                },
                {
                    _id: 'user_2',
                    username: 'Bob',
                    bio: 'Digital nomad',
                    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Bob',
                    followers: [],
                    following: [],
                    createdAt: new Date().toISOString(),
                }
            ],
            posts: [
                {
                    _id: 'post_1',
                    content: 'Just set up my new social app! 🚀',
                    author: 'user_1', // Alice
                    likes: [],
                    createdAt: new Date(Date.now() - 100000).toISOString(),
                },
                {
                    _id: 'post_2',
                    content: 'Hello world! This is a mock post.',
                    author: 'user_2', // Bob
                    likes: ['user_1'],
                    createdAt: new Date().toISOString(),
                }
            ]
        };
        fs.writeFileSync(DB_FILE, JSON.stringify(initialData, null, 2));
        return initialData;
    }

    try {
        const data = fs.readFileSync(DB_FILE, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        console.error('Error reading DB:', error);
        return { users: [], posts: [] };
    }
}

function writeDb(data) {
    try {
        fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
    } catch (error) {
        console.error('Error writing DB:', error);
    }
}

// Initialize global cache if needed, but we'll read from file mostly
// Actually, let's keep in-memory cache and sync to file on writes for performance
if (!global.mockDb) {
    global.mockDb = readDb();
}

const db = global.mockDb;

export const MockUser = {
    find: async () => [...db.users],
    findById: async (id) => db.users.find(u => u._id === id),
    create: async (data) => {
        const newUser = {
            _id: `user_${Date.now()}`,
            avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${data.username}`,
            followers: [],
            following: [],
            createdAt: new Date().toISOString(),
            ...data,
        };
        db.users.push(newUser);
        writeDb(db);
        return newUser;
    },
    save: async (user) => {
        const index = db.users.findIndex(u => u._id === user._id);
        if (index !== -1) {
            db.users[index] = user;
            writeDb(db);
        }
        return user;
    }
};

export const MockPost = {
    find: async () => {
        return db.posts.map(post => ({
            ...post,
            author: db.users.find(u => u._id === post.author)
        }));
    },
    findById: async (id) => {
        const post = db.posts.find(p => p._id === id);
        if (!post) return null;
        return {
            ...post,
            author: db.users.find(u => u._id === post.author)
        };
    },
    create: async (data) => {
        const newPost = {
            _id: `post_${Date.now()}`,
            likes: [],
            createdAt: new Date().toISOString(),
            ...data,
        };
        db.posts.push(newPost);
        writeDb(db);
        return newPost;
    },
    save: async (post) => {
        const index = db.posts.findIndex(p => p._id === post._id);
        if (index !== -1) {
            db.posts[index] = post;
            writeDb(db);
        }
        return post;
    }
};
