const express = require("express");
const app = express();
const PORT = 3000;

// 1) Welcome Router
const welcomeRouter = express.Router();
welcomeRouter.get("/", (req, res) => {
  res.json({ message: "Welcome to my API" });
});
app.use("/welcome", welcomeRouter);

// 2) Profile Router
const profileRouter = express.Router();
profileRouter.get("/", (req, res) => {
  res.json({ name: "Nika", age: 20 });
});
app.use("/profile", profileRouter);

// 3) Route Params: GET /users/:id
app.get("/users/:id", (req, res) => {
  res.json({ id: Number(req.params.id) });
});

// 4) ორი Parameter: GET /users/:id/posts/:postId
app.get("/users/:id/posts/:postId", (req, res) => {
  res.json({
    userId: Number(req.params.id),
    postId: Number(req.params.postId),
  });
});

// 5) Query Parameters: GET /products?page=2&limit=5
app.get("/products", (req, res) => {
  res.json({
    page: Number(req.query.page) || 1,
    limit: Number(req.query.limit) || 10,
  });
});

app.listen(PORT, () => {
  console.log(`Level 217 server running on http://localhost:${PORT}`);
});
