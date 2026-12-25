import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { ShoppingBag, Package, Search } from 'lucide-react';

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState(""); // Search ke liye state

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { data } = await axios.get('http://localhost:5000/api/products');
        setProducts(data);
        setLoading(false);
      } catch (err) {
        console.error("Fetch Error:", err);
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  // Products ko filter karne ka logic
  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    product.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (loading) return (
    <div className="h-screen flex items-center justify-center bg-slate-950">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-950 text-white pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* --- Hero Section --- */}
        <header className="mb-12 text-center">
          <h1 className="text-6xl font-black tracking-tighter mb-4 bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent italic">
            The Future of Local Commerce
          </h1>
          
          {/* --- Search Bar UI --- */}
          <div className="max-w-xl mx-auto mt-8 relative group">
            <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none">
              <Search className="text-slate-500 group-focus-within:text-blue-500 transition-colors" size={20} />
            </div>
            <input 
              type="text" 
              placeholder="Search products, mugs, electronics..."
              className="w-full bg-slate-900/50 border border-white/5 py-5 pl-14 pr-6 rounded-3xl focus:border-blue-500/50 outline-none transition-all backdrop-blur-xl"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </header>

        {/* --- Product Grid --- */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-20 border border-dashed border-white/10 rounded-[3rem]">
            <Package className="mx-auto text-slate-700 mb-4" size={48} />
            <p className="text-slate-500 text-xl font-bold italic">Koi product nahi mila, bhai!</p>
            <button 
              onClick={() => setSearchQuery("")}
              className="mt-4 text-blue-500 font-bold hover:underline"
            >
              Clear Search
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product) => (
              <div key={product._id} className="group bg-slate-900/40 border border-white/5 rounded-[2.5rem] overflow-hidden hover:border-blue-500/30 transition-all duration-500 hover:shadow-2xl hover:shadow-blue-500/10">
                
                {/* Product Image - Corrected Link with Backticks */}
                <Link to={`/product/${product._id}`} className="block relative aspect-square overflow-hidden">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute top-4 right-4 bg-blue-600/90 backdrop-blur-md px-3 py-1 rounded-full text-xs font-black uppercase tracking-widest">
                    {product.category}
                  </div>
                </Link>

                <div className="p-8 space-y-4">
                  {/* Corrected Link for Product Name */}
                  <Link to={`/product/${product._id}`}>
                    <h3 className="text-xl font-bold text-white group-hover:text-blue-400 transition-all line-clamp-1 italic">
                      {product.name}
                    </h3>
                  </Link>
                  <p className="text-slate-500 text-sm line-clamp-2 font-medium">
                    {product.description}
                  </p>
                  
                  <div className="pt-4 flex items-center justify-between border-t border-white/5">
                    <div className="flex flex-col">
                      <span className="text-[10px] text-slate-500 uppercase font-black tracking-widest">Price</span>
                      <span className="text-2xl font-black text-white">₹{product.price}</span>
                    </div>
                    <button className="bg-white text-black p-4 rounded-2xl hover:bg-blue-500 hover:text-white transition-all shadow-xl active:scale-95">
                      <ShoppingBag size={20} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;