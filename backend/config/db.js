const mongoose = require('mongoose');

let memoryServer = null;
let dbMode = 'unconnected';

/**
 * Connects to MongoDB using MONGO_URI, or falls back to mongodb-memory-server
 * when USE_IN_MEMORY_DB=true in non-production environments.
 */
const connectDB = async () => {
  const useInMemory =
    process.env.USE_IN_MEMORY_DB === 'true' && process.env.NODE_ENV !== 'production';

  try {
    let uri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/iron_elite_fitness';

    if (useInMemory) {
      const { MongoMemoryServer } = require('mongodb-memory-server');
      memoryServer = await MongoMemoryServer.create();
      uri = memoryServer.getUri();
      dbMode = 'in-memory';
    } else {
      dbMode = 'mongodb';
    }

    const conn = await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 6000,
    });

    console.log(`MongoDB Connected (${dbMode}): ${conn.connection.host}`);
    return conn;
  } catch (error) {
    if (process.env.NODE_ENV !== 'production' && !useInMemory) {
      console.warn(
        `Primary MongoDB connection failed (${error.message}). Attempting in-memory MongoDB fallback for local dev...`
      );
      try {
        const { MongoMemoryServer } = require('mongodb-memory-server');
        memoryServer = await MongoMemoryServer.create();
        const memUri = memoryServer.getUri();
        const conn = await mongoose.connect(memUri);
        dbMode = 'in-memory-fallback';
        console.log(`MongoDB Connected (${dbMode}): ${conn.connection.host}`);
        return conn;
      } catch (memErr) {
        console.error(`In-memory MongoDB fallback failed: ${memErr.message}`);
        process.exit(1);
      }
    }

    console.error(`MongoDB Connection Error: ${error.message}`);
    process.exit(1);
  }
};

const disconnectDB = async () => {
  await mongoose.disconnect();
  if (memoryServer) {
    await memoryServer.stop();
    memoryServer = null;
  }
};

const getDbMode = () => dbMode;

module.exports = { connectDB, disconnectDB, getDbMode };
