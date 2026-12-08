import dns from 'node:dns';
import mongoose from 'mongoose';

/**
 * Connect to MongoDB, falling back to public DNS resolvers when Node's
 * c-ares resolver defaults to loopback (which breaks mongodb+srv:// on Windows).
 */
export async function connectDB(uri = process.env.MONGODB_URI) {
  if (!uri) throw Error('Configure MONGODB_URI.');
  const servers = dns.getServers();
  if (servers.length === 0 || servers.every(s => s === '127.0.0.1' || s === '::1')) {
    dns.setServers(['8.8.8.8', '1.1.1.1']);
  }
  await mongoose.connect(uri);
}

