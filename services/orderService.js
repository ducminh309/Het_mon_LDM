function calculateTotal(products) {
  return products.reduce((sum, p) => sum + p.price * p.quantity, 0);
}

function printOrders(orders) {
  orders.forEach(order => {
    console.log(`\nOrder ${order.orderid}`);
    console.log("No | Name | Price | Qty | Total");

    order.products.forEach((p, i) => {
      const total = p.price * p.quantity;
      console.log(`${i+1} | ${p.product_name} | ${p.price} | ${p.quantity} | ${total}`);
    });
  });
}

module.exports = {
  calculateTotal,
  printOrders
};