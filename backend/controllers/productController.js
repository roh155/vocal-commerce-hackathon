const Product = require('../models/Product');

// 1. Naya product banane ke liye
const createProduct = async (req, res) => {
  try {
    const { name, price, description, category, seller } = req.body;
    if (!req.file) return res.status(400).json({ message: "Photo upload nahi hui!" });

    const product = new Product({
      name, price, description, category,
      image: req.file.path,
      seller
    });

    const savedProduct = await product.save();
    res.status(201).json(savedProduct);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 2. Saare products dikhane ke liye
const getProducts = async (req, res) => {
  try {
    const products = await Product.find().populate('seller', 'name');
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 3. --- YEH MISSING THA: Single product ki detail nikalne ke liye ---
const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id).populate('seller', 'name');
    if (product) {
      res.json(product);
    } else {
      res.status(404).json({ message: "Product nahi mila!" });
    }
  } catch (error) {
    res.status(500).json({ message: "Invalid ID Format" });
  }
};

// SABSE ZAROORI: Teeno functions ko export karein
module.exports = { createProduct, getProducts, getProductById };