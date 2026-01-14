const mongoose = require('mongoose');

const MONGODB_URI = "mongodb+srv://affan:affan123456789@cluster0.ayvcfps.mongodb.net/?appName=Cluster0";

async function testConnection() {
    console.log('Attempting to connect to MongoDB Atlas...');
    try {
        await mongoose.connect(MONGODB_URI);
        console.log('✅ Successfully connected to MongoDB Atlas!');
        console.log('Connection state:', mongoose.connection.readyState);
        console.log('Host:', mongoose.connection.host);
        console.log('Database Name:', mongoose.connection.name);

        // List collections to see if we can access data
        const collections = await mongoose.connection.db.listCollections().toArray();
        console.log('Collections:', collections.map(c => c.name));

        await mongoose.disconnect();
        console.log('Disconnected.');
    } catch (error) {
        console.error('❌ Connection failed:', error.message);
        console.error('Full error:', error);
    }
}

testConnection();
