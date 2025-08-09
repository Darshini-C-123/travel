import mongoose, { Connection } from "mongoose";

if (!process.env.DATABASE_URI) {
  console.error("DATABASE_URI is not defined in the environment variables.");
  throw new Error("Please add your DATABASE_URI to .env.local");
}

const MONGODB_URL = process.env.DATABASE_URI;

type MongooseCache = {
  conn: Connection | null;
  promise: Promise<Connection> | null;
};

// Extend the `global` object directly for caching
const globalWithMongoose = global as typeof globalThis & {
  mongoose: MongooseCache;
};

let cached = globalWithMongoose.mongoose;

if (!cached) {
  cached = globalWithMongoose.mongoose = { conn: null, promise: null };
}

const connectMongoDb = async (): Promise<Connection> => {
  if (cached.conn) {
    return cached.conn;
  }

  if (!cached.promise) {
    const opts = {
      bufferCommands: false,
    };

    cached.promise = mongoose.connect(MONGODB_URL, opts).then((mongoose) => {
      return mongoose.connection;
    });
  }

  cached.conn = await cached.promise;
  console.log("Connected to MongoDB");
  return cached.conn;
};

export default connectMongoDb;
