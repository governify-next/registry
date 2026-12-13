import { randomBytes } from 'node:crypto';
import { MongoMemoryServer } from 'mongodb-memory-server';
import mongoose from 'mongoose';
import { afterAll, afterEach, beforeAll } from 'vitest';

process.env.JWT_SECRET = randomBytes(32).toString('hex');

let mongo: MongoMemoryServer;

beforeAll(async () => {
    mongo = await MongoMemoryServer.create();
    const uri = mongo.getUri();
    await mongoose.connect(uri);
    await Promise.all(Object.values(mongoose.models).map((model) => model.init()));
});

afterAll(async () => {
    await mongoose.disconnect();
    await mongo.stop();
});

afterEach(async () => {
    const collections = await mongoose.connection?.db?.collections();
    if (!collections) return;
    for (const collection of collections) {
        await collection.deleteMany({});
    }
});
