const cartService = require("../services/cartService");


// @desc    Create new cart
// @route   POST /api/carts
const createCart = async (req, res) => {
    try {
        const cart = await cartService.createCart();

        res.status(201).json(cart);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// @desc    Get cart by id
// @route   GET /api/carts/:id
const getCart = async (req, res) => {
    try {
        const cart = await cartService.getCartById(req.params.id);

        if (!cart) {
            return res.status(404).json({
                message: "Cart not found"
            });
        }

        res.status(200).json(cart);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// @desc    Add product to cart
// @route   POST /api/carts/:id
const addToCart = async (req, res) => {
    try {
        const { productId, quantity } = req.body;

        const cart = await cartService.addProductToCart(
            req.params.id,
            productId,
            quantity
        );

        if (!cart) {
            return res.status(404).json({
                message: "Cart not found"
            });
        }

        res.status(200).json(cart);

    } catch (error) {

        if (error.message === "Product not found") {
            return res.status(404).json({
                message: error.message
            });
        }

        res.status(500).json({
            message: error.message
        });
    }
};


// @desc    Remove product from cart
// @route   DELETE /api/carts/:id/:productId
const removeFromCart = async (req, res) => {
    try {

        const cart = await cartService.removeProductFromCart(
            req.params.id,
            req.params.productId
        );

        if (!cart) {
            return res.status(404).json({
                message: "Cart not found"
            });
        }

        res.status(200).json(cart);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


module.exports = {
    createCart,
    getCart,
    addToCart,
    removeFromCart
};