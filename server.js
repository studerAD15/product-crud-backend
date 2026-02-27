const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const morgan = require("morgan");
require("dotenv").config();

const app = express();

// middleware
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

// environment defaults & validation
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/productsdb";
if (!process.env.MONGO_URI) {
  console.warn("MONGO_URI not provided, falling back to localhost");
}

// connect to database
mongoose
  .connect(MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.error("Mongo connection error", err));

const productRoutes = require("./routes/productroutes");
app.use("/api/products", productRoutes);

// generic error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: "Internal server error" });
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));