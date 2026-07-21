const express = require("express");

const router = express.Router();


const {
    createCart,
    getCart,
    addToCart,
    removeFromCart
} = require("../controllers/cartController");


// Create new cart
router.post("/", createCart);


// Get cart by id
router.get("/:id", getCart);


// Add product to cart
router.post("/:id", addToCart);


// Remove product from cart
router.delete("/:id/:productId", removeFromCart);



module.exports = router;