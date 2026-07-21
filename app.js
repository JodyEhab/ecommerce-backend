require("dotenv").config();

const express = require("express");
const connectDB = require("./db");

const productRoutes = require("./routes/productRoutes");
const cartRoutes = require("./routes/cartRoutes");

// Error Middleware
const errorHandler = require("./middleware/errorMiddleware");

const app = express();

const PORT = process.env.PORT || 5000;

// Connect to MongoDB
connectDB();

// Middleware
app.use(express.json());

// Routes
app.use("/api/products", productRoutes);
app.use("/api/carts", cartRoutes);

// Home Route
app.get("/", (req, res) => {
    res.send("Welcome to the eCommerce Backend API!");
});

// Error Middleware (لازم يكون بعد الـ Routes)
app.use(errorHandler);

// Start Server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});