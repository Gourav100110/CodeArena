const mongoose = require('mongoose');

const mongoUri = process.env.MONGODB_URI || process.env.DB_CONNECT_STRING;

if (!mongoUri) {
    throw new Error('MongoDB connection string is not defined. Set MONGODB_URI in your environment.');
}

async function connectToDatabase() {
    try {
        await mongoose.connect(mongoUri, {
            serverSelectionTimeoutMS: 5000,
        });
        const { host, port, name } = mongoose.connection;
        console.log(`MongoDB connected: ${host}:${port}/${name}`);
    } catch (error) {
        console.error('Failed to connect to MongoDB', error);
        throw error;
    }
}

module.exports = connectToDatabase;
