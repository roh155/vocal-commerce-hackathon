const express = require('express');
const router = express.Router();
// Check karein ke yahan 'getProductById' likha hai
const { createProduct, getProducts, getProductById } = require('../controllers/productController');
const upload = require('../config/cloudinary');

router.post('/add', upload.single('image'), createProduct);
router.get('/', getProducts);

// Route mein ':' hona zaroori hai
router.get('/:id', getProductById);

module.exports = router;