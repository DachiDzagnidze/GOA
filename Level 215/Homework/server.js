const express = require("express");
const app = express();
const PORT = 3000;

// 5) visitM — ითვლის მოთხოვნების რაოდენობას ყველა Route-ზე
let visitCount = 0;
function visitM(req, res, next) {
  visitCount++;
  console.log(`Visit: ${visitCount}`);
  next();
}

// 1) maintenanceM — შემთხვევითად წყვეტს, მუშაობს თუ არა სერვერი
function maintenanceM(req, res, next) {
  if (Math.random() > 0.8) {
    return res.status(503).json({
      message: "Server is under maintenance",
    });
  }
  next();
}

// 2) ageM — ამოწმებს Query Parameter `age`-ს
function ageM(req, res, next) {
  const age = Number(req.query.age);
  if (age >= 18) {
    return next();
  }
  return res.status(403).json({
    message: "You must be 18 or older",
  });
}

// 3) tokenM — ამოწმებს Header-იდან `token`-ს
function tokenM(req, res, next) {
  const token = req.headers.token;
  if (token === "abcd1234") {
    return next();
  }
  return res.status(401).json({
    message: "Invalid token",
  });
}

// 4) loggerM და secretM
function loggerM(req, res, next) {
  console.log(`${req.method} ${req.url}`);
  next();
}

function secretM(req, res, next) {
  if (req.query.secret === "open") {
    return next();
  }
  return res.status(403).send("Access Denied");
}

// გლობალური Middleware-ები (ყველა Route-მდე)
app.use(visitM);
app.use(maintenanceM);

// 1 & 5) Route-ები
app.get("/", (req, res) => {
  res.send("Home Page");
});

app.get("/about", (req, res) => {
  res.send("About Page");
});

app.get("/contact", (req, res) => {
  res.send("Contact Page");
});

app.get("/shop", (req, res) => {
  res.send("Shop Page");
});

// 2) GET /movies
app.get("/movies", ageM, (req, res) => {
  res.send("Welcome to the movie page.");
});

// 3) GET /profile
app.get("/profile", tokenM, (req, res) => {
  res.send("User Profile");
});

// 4) GET /secret
app.get("/secret", loggerM, secretM, (req, res) => {
  res.send("Welcome to the secret page!");
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
