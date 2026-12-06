import dns from 'dns';
import { MongoClient } from 'mongodb';

const globalForMongo = globalThis;

export async function getDb() {
  const uri = process.env.MONGODB_URI;
  if (!uri) return null;

  // Some Windows/router DNS resolvers block SRV lookups required by mongodb+srv://
  if (uri.startsWith('mongodb+srv://')) {
    dns.setServers(['8.8.8.8', '1.1.1.1']);
  }

  if (!globalForMongo._mongoClientPromise) {
    const client = new MongoClient(uri);
    globalForMongo._mongoClientPromise = client.connect();
  }
  const client = await globalForMongo._mongoClientPromise;
  return client.db(process.env.MONGODB_DB || 'portfolio');
}
