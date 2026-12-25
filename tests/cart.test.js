const assert = require("node:assert");
const { test } = require("node:test");
const { total, applyDiscount } = require("../cart");

test("the total adds the prices", () => {
  assert.equal(total([10, 20]), 30);
});

test("a discount above 100 is refused", () => {
  assert.throws(() => applyDiscount(10000, 150));
});
