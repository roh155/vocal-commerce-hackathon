import React, { useState, useEffect } from 'react';
import { Trash2, ShoppingBag, ArrowRight, ArrowLeft } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

const Cart = () => {
  const [cartItems, setCartItems] = useState([]);
  const navigate = useNavigate();

  // 1. LocalStorage se data load karna
  useEffect(() => {
    const items = JSON.parse(localStorage.getItem('cart')) || [];
    setCartItems(items);
  }, []);

  // 2. Item ko delete karne ka logic
  const removeItem = (id) => {
    const updatedCart = cartItems.filter(item => item._id !== id);
    setCartItems(updatedCart);
    localStorage.setItem('cart', JSON.stringify(updatedCart));
    
    // Navbar ko turant update karne ke liye event
    window.dispatchEvent(new Event('cartUpdated'));
  };

  // 3. Total Price calculate karna
  const totalPrice = cartItems.reduce((acc, item) => acc + Number(item.price), 0);

  // 4. Checkout function
  const handleCheckout = () => {
    alert("Order Placed Successfully! 🎉");
    localStorage.removeItem('cart'); // Cart khali karein
    window.dispatchEvent(new Event('cartUpdated')); // Navbar update
    navigate('/order-success'); // Success page par bhejein
  };

  // --- Agar cart khali hai toh ye dikhega ---
  if (cartItems.length === 0) return (
    <div className="h-screen bg-slate-950 text-white flex flex-col items-center justify-center gap-6">
      <div className="bg-slate-900 p-8 rounded-[3rem] border border-white/5 shadow-2xl">
        <ShoppingBag size={80} className="text-slate-700 mx-auto mb-4" />
        <h2 className="text-3xl font-black italic text-slate-400">Aapka Cart khali hai!</h2>
      </div>
      <Link to="/" className="flex items-center gap-2 bg-blue-600 px-10 py-5 rounded-2xl font-black text-xl hover:bg-blue-500 transition-all shadow-lg">
        <ArrowLeft size={20} /> Shopping Shuru Karein
      </Link>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-950 text-white pt-32 pb-20 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-12">
           <h1 className="text-5xl font-black tracking-tighter italic">Your Cart</h1>
           <span className="bg-blue-600/20 text-blue-400 px-4 py-2 rounded-full font-bold border border-blue-500/20">
             {cartItems.length} Items
           </span>
        </div>
        
        {/* --- Cart Items List --- */}
        <div className="space-y-4">
          {cartItems.map((item) => (
            <div key={item._id} className="group bg-slate-900/40 border border-white/5 p-6 rounded-[2.5rem] flex items-center gap-6 hover:border-white/10 transition-all">
              <div className="h-28 w-28 rounded-3xl overflow-hidden bg-slate-800 flex-shrink-0">
                <img src={item.image} alt={item.name} className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-500" />
              </div>
              
              <div className="flex-1">
                <span className="text-[10px] text-blue-500 font-black uppercase tracking-widest">{item.category}</span>
                <h3 className="text-2xl font-bold">{item.name}</h3>
                <p className="text-slate-500 text-sm line-clamp-1">{item.description}</p>
              </div>

              <div className="text-right flex flex-col items-end gap-2">
                <p className="text-2xl font-black">₹{item.price}</p>
                <button 
                  onClick={() => removeItem(item._id)} 
                  className="p-3 bg-red-500/10 text-red-500 rounded-2xl hover:bg-red-500 hover:text-white transition-all shadow-sm"
                  title="Remove Item"
                >
                  <Trash2 size={20} />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* --- Order Summary (Sticky bottom logic) --- */}
        <div className="mt-12 p-8 bg-white text-black rounded-[3rem] shadow-2xl flex flex-col md:flex-row items-center justify-between gap-8 transform hover:scale-[1.02] transition-transform duration-500">
          <div>
            <p className="text-slate-400 font-bold uppercase text-[10px] tracking-[0.2em] mb-1">Total Amount to Pay</p>
            <div className="flex items-baseline gap-1">
               <span className="text-4xl font-black italic">₹{totalPrice}</span>
               <span className="text-xs font-bold text-slate-500">incl. all taxes</span>
            </div>
          </div>
          
          <button 
            onClick={handleCheckout}
            className="w-full md:w-auto bg-blue-600 text-white px-12 py-6 rounded-2xl font-black text-2xl flex items-center justify-center gap-4 hover:bg-slate-950 transition-all group shadow-xl shadow-blue-500/20"
          >
            Checkout Now 
            <ArrowRight className="group-hover:translate-x-2 transition-transform" size={28} />
          </button>
        </div>

        {/* Back Link */}
        <div className="mt-8 text-center">
           <Link to="/" className="text-slate-500 hover:text-white font-bold transition-all text-sm uppercase tracking-widest">
             ← Continue Browsing
           </Link>
        </div>
      </div>
    </div>
  );
};

export default Cart;