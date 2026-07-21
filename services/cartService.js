const Cart = require("../models/Cart");
const Product = require("../models/Product");

// Create cart
const createCart = async () => {
    return await Cart.create({
        products: []
    });
};

// Get cart by ID
const getCartById = async (id) => {
    return await Cart.findById(id).populate("products.product");
};

// Calculate total price
const calculateTotal = async (products) => {
    let total = 0;

    for (const item of products) {
        const product = await Product.findById(item.product);

        if (product) {
            total += product.price * item.quantity;
        }
    }

    return total;
};

// Add product to cart
const addProductToCart = async (cartId, productId, quantity = 1) => {
    const cart = await Cart.findById(cartId);

    if (!cart) {
        return null;
    }

    const product = await Product.findById(productId);

    if (!product) {
        throw new Error("Product not found");
    }

    const existingProduct = cart.products.find(
        item => item.product.toString() === productId
    );

    if (existingProduct) {
        existingProduct.quantity += quantity;
    } else {
        cart.products.push({
            product: productId,
            quantity
        });
    }

    cart.totalPrice = await calculateTotal(cart.products);

    await cart.save();

    return cart;
};

// Remove product from cart
const removeProductFromCart = async (cartId, productId) => {
    const cart = await Cart.findById(cartId);

    if (!cart) {
        return null;
    }

    cart.products = cart.products.filter(
        item => item.product.toString() !== productId
    );

    cart.totalPrice = await calculateTotal(cart.products);

    await cart.save();

    return cart;
};

module.exports = {
    createCart,
    getCartById,
    addProductToCart,
    removeProductFromCart
};