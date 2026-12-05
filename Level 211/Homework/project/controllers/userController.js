const { getUsers } = require("../services/userService");

function showUsers() {
  const users = getUsers();
  console.log("Users:", users);
  return users;
}

showUsers();

module.exports = { showUsers };
