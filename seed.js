require("dotenv").config();

const mongoose = require("mongoose");
const Product = require("./models/Product");

const products = [
    {
        name: "iPhone 15 Pro",
        description: "Apple smartphone",
        price: 1500,
        image: "iphone15pro.jpg",
        category: "Phones",
        stock: 20
    },
    {
        name: "Samsung S25",
        description: "Samsung smartphone",
        price: 1000,
        image: "s25.jpg",
        category: "Phones",
        stock: 15
    },
    {
        name: "MacBook Air M3",
        description: "Apple laptop",
        price: 2200,
        image: "macbook.jpg",
        category: "Laptops",
        stock: 8
    }
];

const seedDatabase = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        console.log("MongoDB Connected");

        // Delete old products
        await Product.deleteMany();

        console.log("Old products deleted");

        // Insert sample products
        await Product.insertMany(products);

        console.log("Sample products inserted");

        process.exit();
    } catch (error) {
        console.error(error);
        process.exit(1);
    }
};

seedDatabase();