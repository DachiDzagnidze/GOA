const express = require("express");
const app = express();
const PORT = 3000;

// 1 & 3) Routes
app.get("/", (req, res) => {
  res.send("Hello Express!");
});

// 2 & 3) About Page
app.get("/about", (req, res) => {
  res.send("This is About Page");
});

app.get("/contact", (req, res) => {
  res.send("Contact Page");
});

app.get("/products", (req, res) => {
  res.send("Products Page");
});

// 4) URL Params
app.get("/users/:id", (req, res) => {
  res.send(`User ID: ${req.params.id}`);
});

// 5) ორი Params
app.get("/users/:id/posts/:postId", (req, res) => {
  res.send(`User ID: ${req.params.id}, Post ID: ${req.params.postId}`);
});

app.listen(PORT, () => {
  console.log(`Level 219 server running on http://localhost:${PORT}`);
});
