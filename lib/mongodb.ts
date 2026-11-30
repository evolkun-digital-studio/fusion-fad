import "server-only";

import { MongoClient, type Db } from "mongodb";

declare global {
  var fusionfadMongoPromise: Promise<MongoClient> | undefined;
}

function clientPromise() {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("MONGODB_URI is not configured.");

  if (!global.fusionfadMongoPromise) {
    global.fusionfadMongoPromise = new MongoClient(uri).connect();
  }
  return global.fusionfadMongoPromise;
}

export async function getDatabase(): Promise<Db> {
  const client = await clientPromise();
  return client.db(process.env.MONGODB_DB || "fusionfad");
}

