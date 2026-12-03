import "server-only";

import { MongoClient, type Db } from "mongodb";
import { DatabaseUnavailableError } from "@/lib/errors";

declare global {
  var fusionfadMongoPromise: Promise<MongoClient> | undefined;
}

function clientPromise() {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new DatabaseUnavailableError("MONGODB_URI is not configured.");

  if (!global.fusionfadMongoPromise) {
    global.fusionfadMongoPromise = new MongoClient(uri, { serverSelectionTimeoutMS: 10000 }).connect().catch((cause: unknown) => {
      // A failed connection must not prevent later requests from reconnecting.
      global.fusionfadMongoPromise = undefined;
      throw new DatabaseUnavailableError("MongoDB connection failed.", { cause });
    });
  }
  return global.fusionfadMongoPromise;
}

export async function getDatabase(): Promise<Db> {
  const client = await clientPromise();
  return client.db(process.env.MONGODB_DB || "fusionfad");
}

