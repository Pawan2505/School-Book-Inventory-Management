require("dotenv").config();
const express = require("express");
const cors = require("cors");
require("./src/config/db");

// ROUTES
const masterRoutes = require("./src/routes/masterRoutes");
const bookRoutes = require("./src/routes/bookRoutes");
const bookSetRoutes = require("./src/routes/bookSetRoutes");

const app = express();

// MIDDLEWARE
app.use(cors());
app.use(express.json());


// ROUTE BASES
app.use("/api/master", masterRoutes);
app.use("/api/books", bookRoutes);
app.use("/api/book-set", bookSetRoutes);

// TEST ROUTE (optional)
app.get("/", (req, res) => {
  res.send("School Book Inventory API is running");
});

// SERVER
const PORT = process.env.PORT || 5000;
app.listen(PORT, (err) => {
  if (err) {
    console.log(err);
    return;
  }
  console.log(`Server running on port ${PORT}`);
});
