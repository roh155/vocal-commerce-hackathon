const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/db');

// Config and Database
dotenv.config();
connectDB(); // Database connect karne ke liye

const app = express();

// Middlewares
app.use(cors()); 
app.use(express.json());

// Routes Imports
const userRoutes = require('./routes/userRoutes');
const productRoutes = require('./routes/productRoutes');

// Routes Setup
app.get('/', (req, res) => {
  res.send('VocalCommerce API is running...');
});

app.use('/api/users', userRoutes);
app.use('/api/products', productRoutes);

// Server Start
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});