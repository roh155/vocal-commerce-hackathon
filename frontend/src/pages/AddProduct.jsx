import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { PackagePlus, IndianRupee, Image as ImageIcon, Loader2, ClipboardList } from 'lucide-react';

const AddProduct = () => {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    category: ''
  });
  const [imageFile, setImageFile] = useState(null);
  const [loading, setLoading] = useState(false);
  
  const navigate = useNavigate();

  // 1. Check karein ki user Seller hai ya nahi
  useEffect(() => {
    const role = localStorage.getItem('userRole');
    if (role !== 'seller') {
      alert("Sirf Sellers hi product add kar sakte hain!");
      navigate('/');
    }
  }, [navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Seller ID localStorage se nikaalein (Hardcoded nahi)
    const sellerId = localStorage.getItem('userId');
    
    if (!imageFile) {
      alert("Bhai, photo toh select karo!");
      return;
    }

    setLoading(true); // Gol-gol ghumna shuru

    // File upload ke liye FormData zaroori hai
    const data = new FormData();
    data.append('name', formData.name);
    data.append('description', formData.description);
    data.append('price', formData.price);
    data.append('category', formData.category);
    data.append('image', imageFile); // 'image' wahi naam hai jo backend dhoond raha hai
    data.append('seller', sellerId);

    try {
      // Backend URL check karein (5000 port)
      const response = await axios.post('http://localhost:5000/api/products/add', data, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });

      alert("Product Listed Successfully! 🚀");
      navigate('/'); // Home par wapas bhej do
      
    } catch (err) {
      console.error("Upload Error:", err);
      alert(err.response?.data?.message || "Upload failed! Check Backend Terminal.");
    } finally {
      // YEH SABSE ZAROORI HAI: Spinner ko rokne ke liye
      setLoading(false); 
    }
  };

  return (
    <div className="min-h-screen pt-28 pb-10 bg-slate-950 flex justify-center px-6">
      <div className="bg-slate-900/50 backdrop-blur-xl border border-white/5 p-8 rounded-[2.5rem] w-full max-w-2xl shadow-2xl">
        
        <div className="text-center mb-10">
          <h2 className="text-3xl font-black text-white italic tracking-tighter">LIST YOUR PRODUCT</h2>
          <p className="text-slate-400">Add details and photos to start selling</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Product Name */}
          <div className="space-y-2">
            <label className="text-slate-400 ml-2 font-bold text-sm uppercase">Product Name</label>
            <input 
              type="text" 
              placeholder="e.g. Handmade Coffee Mug"
              required
              className="w-full bg-slate-800/40 border border-slate-700 rounded-2xl py-4 px-6 text-white focus:outline-none focus:border-blue-500 transition-all"
              onChange={(e) => setFormData({...formData, name: e.target.value})}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            {/* Price */}
            <div className="space-y-2">
              <label className="text-slate-400 ml-2 font-bold text-sm uppercase text-white/50 flex items-center gap-1">
                <IndianRupee size={14}/> Price
              </label>
              <input 
                type="number" 
                placeholder="0.00"
                required
                className="w-full bg-slate-800/40 border border-slate-700 rounded-2xl py-4 px-6 text-white focus:outline-none focus:border-blue-500 transition-all"
                onChange={(e) => setFormData({...formData, price: e.target.value})}
              />
            </div>
            {/* Category */}
            <div className="space-y-2">
              <label className="text-slate-400 ml-2 font-bold text-sm uppercase text-white/50 flex items-center gap-1">
                <ClipboardList size={14}/> Category
              </label>
              <input 
                type="text" 
                placeholder="Electronics, Fashion..."
                required
                className="w-full bg-slate-800/40 border border-slate-700 rounded-2xl py-4 px-6 text-white focus:outline-none focus:border-blue-500 transition-all"
                onChange={(e) => setFormData({...formData, category: e.target.value})}
              />
            </div>
          </div>

          {/* Description */}
          <div className="space-y-2">
            <label className="text-slate-400 ml-2 font-bold text-sm uppercase">Description</label>
            <textarea 
              placeholder="Tell buyers about your product..."
              rows="3"
              className="w-full bg-slate-800/40 border border-slate-700 rounded-2xl py-4 px-6 text-white focus:outline-none focus:border-blue-500 transition-all"
              onChange={(e) => setFormData({...formData, description: e.target.value})}
            ></textarea>
          </div>

          {/* Image Upload */}
          <div className="space-y-2">
            <label className="text-slate-400 ml-2 font-bold text-sm uppercase">Product Image</label>
            <div className="relative group">
              <input 
                type="file" 
                accept="image/*"
                onChange={(e) => setImageFile(e.target.files[0])}
                className="hidden" 
                id="imageInput"
              />
              <label 
                htmlFor="imageInput" 
                className="flex items-center justify-center gap-3 w-full bg-slate-800/40 border-2 border-dashed border-slate-700 rounded-2xl py-6 cursor-pointer hover:border-blue-500 hover:bg-blue-500/5 transition-all"
              >
                <ImageIcon className="text-slate-400" />
                <span className="text-slate-400">{imageFile ? imageFile.name : "Choose a clear photo"}</span>
              </label>
            </div>
          </div>

          {/* Submit Button */}
          <button 
            type="submit"
            disabled={loading}
            className={`w-full py-5 rounded-2xl font-black text-xl flex items-center justify-center gap-3 transition-all shadow-xl shadow-blue-500/20 
              ${loading ? 'bg-slate-700 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-500 text-white'}`}
          >
            {loading ? (
              <> <Loader2 className="animate-spin" /> Processing... </>
            ) : (
              <> <PackagePlus /> List Product Now </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddProduct;