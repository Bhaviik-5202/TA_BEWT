import { MongoClient } from "mongodb";

let client: MongoClient | null = null;

export async function fetchMongoRecords() {
  const uri = process.env.MONGODB_URI ?? "mongodb://127.0.0.1:27017";
  const dbName = process.env.MONGODB_DB ?? "bewt_db";

  if (!client) {
    client = new MongoClient(uri);
    await client.connect();
  }

  const db = client.db(dbName);
  const docs = await db.collection("students").find({}).limit(50).toArray();
  return docs.map((d) => ({ ...d, _id: d._id.toString() }));
}
