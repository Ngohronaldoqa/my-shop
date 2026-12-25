const assert = require("node:assert");
const { test } = require("node:test");
const { canLogin } = require("../login");

test("a wrong password is rejected", () => {
  assert.equal(canLogin("ada", "wrong"), false);
});
