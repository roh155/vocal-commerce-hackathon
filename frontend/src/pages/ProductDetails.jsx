import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { ShoppingCart, ArrowLeft } from 'lucide-react';

const ProductDetails = () => {
  const { id } = useParams(); 
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getProduct = async () => {
      try {
        const { data } = await axios.get(`http://localhost:5000/api/products/${id}`);
        setProduct(data);
        setLoading(false);
      } catch (err) {
        console.error(err);
        setLoading(false);
      }
    };
    getProduct();
  }, [id]);

  // --- Add to Cart Logic ---
  const addToCart = () => {
    // 1. LocalStorage se purana cart nikalein
    const existingCart = JSON.parse(localStorage.getItem('cart')) || [];

    // 2. Check karein ki product pehle se cart mein hai ya nahi
    const isDuplicate = existingCart.find((item) => item._id === product._id);

    if (isDuplicate) {
      alert("Yeh product pehle se cart mein hai! 😊");
    } else {
      // 3. Naya cart banayein aur save karein
      const newCart = [...existingCart, { ...product, quantity: 1 }];
      localStorage.setItem('cart', JSON.stringify(newCart));
      alert("Product Cart mein add ho gaya! 🛒");
    }
  };

  if (loading) return (
    <div className="h-screen bg-slate-950 text-white flex items-center justify-center">
      <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-blue-500"></div>
    </div>
  );
  
  if (!product) return (
    <div className="h-screen bg-slate-950 text-white flex items-center justify-center">
      Product not found!
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-950 text-white pt-32 pb-20 px-6">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        
        {/* Left: Product Image */}
        <div className="rounded-[3rem] overflow-hidden border border-white/10 bg-slate-900 shadow-2xl">
          <img 
            src={product.image} 
            alt={product.name} 
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" 
          />
        </div>

        {/* Right: Product Info */}
        <div className="flex flex-col space-y-8">
          <div>
            <span className="text-blue-500 font-bold uppercase tracking-[0.2em] text-sm">
              {product.category}
            </span>
            <h1 className="text-6xl font-black mt-2 tracking-tighter italic">
              {product.name}
            </h1>
          </div>

          <p className="text-slate-400 text-xl leading-relaxed font-medium">
            "{product.description}"
          </p>

          <div className="flex items-baseline gap-4">
            <span className="text-slate-500 text-lg uppercase font-bold">Price:</span>
            <span className="text-5xl font-black text-white">₹{product.price}</span>
          </div>
          
          {/* Add to Cart Button */}
          <button 
            onClick={addToCart}
            className="group relative bg-blue-600 hover:bg-blue-500 text-white py-6 rounded-[2rem] font-black text-2xl flex items-center justify-center gap-4 transition-all active:scale-95 shadow-[0_20px_50px_rgba(37,99,235,0.3)]"
          >
            <ShoppingCart className="group-hover:rotate-12 transition-transform" size={28} />
            Add to Cart
          </button>

          <div className="flex items-center gap-2 text-slate-500 font-bold">
            <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse"></div>
            In Stock & Ready to Ship
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;