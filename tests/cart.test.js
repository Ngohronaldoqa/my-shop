const assert = require("node:assert");
const { test } = require("node:test");
const { total } = require("../cart");

test("the total adds the prices", () => {
  assert.equal(total([10, 20]), 30);
});
