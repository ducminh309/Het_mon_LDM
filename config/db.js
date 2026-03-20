const { MongoClient } = require("mongodb");

const url = "mongodb+srv://minhnguyen3092002_db_user:minhminh2002z@cluster0.wzmi9ov.mongodb.net/?appName=Cluster0";
const client = new MongoClient(url);

async function connectDB() {
  await client.connect();
  return client.db("eShop");
}

module.exports = connectDB;