// Adds up the prices in the cart
function total(prices) {
  return prices.reduce((sum, price) => sum + price, 0);
}

function count(prices) {
  return prices.length;
}

function applyDiscount(amount, percent) {
  if (percent < 0 || percent > 100) {
    throw new Error("The percent must be 0 to 100");
  }
  return amount - amount * (percent / 100);
}

module.exports = { total, count, applyDiscount };
// All prices are in francs
