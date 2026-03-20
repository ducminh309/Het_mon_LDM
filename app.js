const { MongoClient } = require("mongodb");
const readline = require("readline");

const uri = "mongodb+srv://minhnguyen3092002_db_user:minhminh2002z@cluster0.wzmi9ov.mongodb.net/eShop?retryWrites=true&w=majority";
const client = new MongoClient(uri);

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function ask(question) {
  return new Promise((resolve) => {
    rl.question(question, resolve);
  });
}

async function main() {
  await client.connect();
  const db = client.db("eShop");
  const collection = db.collection("OrderCollection");

  console.log("Connected MongoDB");

  // ===== INPUT ORDER =====
  const orderid = parseInt(await ask("Enter order id: "));
  const address = await ask("Enter delivery address: ");

  let products = [];

  while (true) {
    const name = await ask("Product name: ");
    const pid = await ask("Product id: ");
    const price = parseFloat(await ask("Price: "));
    const qty = parseInt(await ask("Quantity: "));

    products.push({
      product_id: pid,
      product_name: name,
      size: "XL",
      price: price,
      quantity: qty,
    });

    const more = await ask("Add more product? (y/n): ");
    if (more !== "y") break;
  }

  // ===== CALCULATE TOTAL =====
  const total = products.reduce((sum, p) => sum + p.price * p.quantity, 0);

  const order = {
    orderid: orderid,
    products: products,
    total_amount: total,
    delivery_address: address,
  };

  // ===== INSERT =====
  await collection.insertOne(order);
  console.log("Inserted!");

  // ===== UPDATE =====
  await collection.updateOne(
    { orderid: orderid },
    { $set: { delivery_address: "HCM" } }
  );
  console.log("Updated address");

  // ===== READ + PRINT =====
  const orders = await collection.find().toArray();

  orders.forEach((order) => {
    console.log(`\nOrder ${order.orderid}`);
    console.log("No | Name | Price | Qty | Total");

    order.products.forEach((p, i) => {
      const total = p.price * p.quantity;
      console.log(
        `${i + 1} | ${p.product_name} | ${p.price} | ${p.quantity} | ${total}`
      );
    });
  });

  // ===== CALCULATE AGAIN =====
  orders.forEach((o) => {
    const total = o.products.reduce(
      (sum, p) => sum + p.price * p.quantity,
      0
    );
    console.log("Calculated total:", total);
  });

  // ===== COUNT SOMI =====
  const result = await collection
    .aggregate([
      { $unwind: "$products" },
      { $match: { "products.product_id": "so mi" } },
      { $group: { _id: null, total: { $sum: "$products.quantity" } } },
    ])
    .toArray();

  console.log("Total somi:", result[0]?.total || 0);

  // ===== DELETE =====
  await collection.deleteOne({ orderid: orderid });
  console.log("Deleted order");

  rl.close();
  process.exit();
}

main();