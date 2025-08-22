import { MongoClient, ServerApiVersion } from "mongodb";

export default function dbConnect(collectionName) {
  // Create a MongoClient with a MongoClientOptions object to set the Stable API version
  const client = new MongoClient(process.env.MONGO_URI, {
    serverApi: {
      version: ServerApiVersion.v1,
      strict: true,
      deprecationErrors: true,
    },
  });

  return client.db("next-mart").collection(collectionName);
}
