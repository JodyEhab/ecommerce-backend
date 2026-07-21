const Product = require("../models/Product");

// Get all products
const getAllProducts = async () => {
    return await Product.find();
};

// Get product by ID
const getProductById = async (id) => {
    return await Product.findById(id);
};

// Create product
const createProduct = async (productData) => {
    return await Product.create(productData);
};

// Update product
const updateProduct = async (id, productData) => {
    return await Product.findByIdAndUpdate(
        id,
        productData,
        {
            new: true,
            runValidators: true
        }
    );
};

// Delete product
const deleteProduct = async (id) => {
    return await Product.findByIdAndDelete(id);
};

module.exports = {
    getAllProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct
};