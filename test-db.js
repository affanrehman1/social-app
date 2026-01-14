const mongoose = require('mongoose');

const MONGODB_URI = "mongodb+srv://alisharjeel2014_db_user:8lge7d9VQYJJGUYK@cluster0.fbys1dn.mongodb.net/?appName=Cluster0";

async function test() {
    try {
        console.log('Connecting to:', MONGODB_URI);
        await mongoose.connect(MONGODB_URI);
        console.log('Connected successfully!');
        process.exit(0);
    } catch (error) {
        console.error('Connection failed:', error);
        process.exit(1);
    }
}

test();
