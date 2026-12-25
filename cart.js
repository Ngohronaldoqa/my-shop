// Adds up the prices in the cart
function total(prices) {
  return prices.reduce((sum, price) => sum + price, 0);
}

function count(prices) {
  return prices.length;
}

function applyDiscount(amount, percent) {
  return amount - amount * (percent / 100);
}

module.exports = { total, count, applyDiscount };
// All prices are in francs
