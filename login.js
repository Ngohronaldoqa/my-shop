const users = { ada: "practice-only" };

function canLogin(name, password) {
  return users[name] === password;
}

module.exports = { canLogin };
// Practice data only
