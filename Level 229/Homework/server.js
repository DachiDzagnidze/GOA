const express = require("express");
const Database = require("better-sqlite3");

const app = express();
const PORT = 3000;
const db = new Database("database.db");

// 1) items ცხრილის შექმნა
db.exec(`
  CREATE TABLE IF NOT EXISTS items (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    price REAL NOT NULL
  );
`);

// 2) users ცხრილის შექმნა (id, name, age)
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    age INTEGER NOT NULL
  );
`);

// საწყისი მონაცემების დამატება, თუ ცხრილები ცარიელია
const itemsCount = db.prepare("SELECT COUNT(*) AS count FROM items").get().count;
if (itemsCount === 0) {
  const insertItem = db.prepare("INSERT INTO items (name, price) VALUES (?, ?)");
  insertItem.run("Laptop", 1200);
  insertItem.run("Mouse", 25);
  insertItem.run("Keyboard", 75);
}

const usersCount = db.prepare("SELECT COUNT(*) AS count FROM users").get().count;
if (usersCount === 0) {
  const insertUser = db.prepare("INSERT INTO users (name, age) VALUES (?, ?)");
  insertUser.run("Nika", 20);
  insertUser.run("Luka", 22);
  insertUser.run("Ana", 19);
}

// 1) GET /items — ყველა item
app.get("/items", (req, res) => {
  const items = db.prepare("SELECT * FROM items").all();
  res.json(items);
});

// 1) GET /item/:id — კონკრეტული item id-ის მიხედვით
app.get("/item/:id", (req, res) => {
  const item = db.prepare("SELECT * FROM items WHERE id = ?").get(req.params.id);
  if (!item) {
    return res.status(404).json({ message: "Item not found" });
  }
  res.json(item);
});

// 2) GET /users — ყველა მომხმარებელი
app.get("/users", (req, res) => {
  const users = db.prepare("SELECT * FROM users").all();
  res.json(users);
});

// 3) GET /user/:id — კონკრეტული მომხმარებელი id-ის მიხედვით
app.get("/user/:id", (req, res) => {
  const user = db.prepare("SELECT * FROM users WHERE id = ?").get(req.params.id);
  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }
  res.json(user);
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
