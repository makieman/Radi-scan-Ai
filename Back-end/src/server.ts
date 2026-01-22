import dotenv from 'dotenv';
import mongoose from 'mongoose';
import app from './app';

// 1. Load environment variables
dotenv.config();

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/radiscan';

// 2. Connect to MongoDB and Start Server
const startServer = async () => {
    try {
        // Connect to Database
        await mongoose.connect(MONGO_URI);
        console.log('✅ MongoDB Connected to:', MONGO_URI);

        // Start Express Server
        app.listen(PORT, () => {
            console.log(`
            ################################################
            🛡️  Server listening on port: ${PORT} 🛡️
            URL: http://localhost:${PORT}
            ################################################
            `);
        });

    } catch (error) {
        console.error('❌ Server Startup Error:', error);
        process.exit(1);
    }
};

startServer();
