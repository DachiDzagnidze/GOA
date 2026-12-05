const express = require("express");
const app = express();
const PORT = 3000;

// 1) / -> "Hello Express!"
app.get("/", (req, res) => {
  res.send("Hello Express!");
});

// 2) /about -> "This is About Page"
app.get("/about", (req, res) => {
  res.send("This is About Page");
});

// 3) /contact -> JSON
app.get("/contact", (req, res) => {
  res.json({
    email: "example@gmail.com",
    phone: "555123456",
  });
});

// 4) /user -> JSON
app.get("/user", (req, res) => {
  res.json({
    name: "Nika",
    age: 20,
  });
});

// 5) /sum -> ორი რიცხვის ჯამი
app.get("/sum", (req, res) => {
  const a = 15;
  const b = 25;
  const result = a + b;
  res.send(`Sum: ${result}`);
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
