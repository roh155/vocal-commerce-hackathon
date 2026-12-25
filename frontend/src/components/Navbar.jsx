import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, LayoutDashboard, LogOut, Home as HomeIcon } from 'lucide-react';

const Navbar = () => {
  const [cartCount, setCartCount] = useState(0);
  const [userRole, setUserRole] = useState(null);
  const navigate = useNavigate();

  // 1. Cart aur User Role load karne ka function
  const updateNavbarState = () => {
    // Cart Count update
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    setCartCount(cart.length);

    // User Role update (Login ke waqt save kiya gaya tha)
    const role = localStorage.getItem('userRole');
    setUserRole(role);
  };

  useEffect(() => {
    updateNavbarState();

    // Listeners taaki logout/login ya cart update par Navbar turant badle
    window.addEventListener('storage', updateNavbarState);
    window.addEventListener('cartUpdated', updateNavbarState);

    return () => {
      window.removeEventListener('storage', updateNavbarState);
      window.removeEventListener('cartUpdated', updateNavbarState);
    };
  }, []);

  // 2. Logout Function
  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('userRole');
    localStorage.removeItem('cart'); // Optional: Logout par cart khali karna
    
    alert("Logout Successful! 👋");
    navigate('/login');
    window.location.reload(); 
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-950/80 backdrop-blur-xl border-b border-white/5 py-4 px-6">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        
        {/* --- Logo --- */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="bg-blue-600 p-2.5 rounded-2xl group-hover:rotate-12 transition-all shadow-lg shadow-blue-500/20">
            <ShoppingCart className="text-white" size={22} />
          </div>
          <span className="text-2xl font-black tracking-tighter text-white italic">VOCAL.</span>
        </Link>

        {/* --- Navigation Links --- */}
        <div className="flex items-center gap-4 md:gap-8">
          
          <Link to="/" className="text-slate-400 hover:text-white font-bold transition-colors flex items-center gap-2">
            <HomeIcon size={18} /> <span className="hidden md:inline">Home</span>
          </Link>
          
          {/* --- CONDITION: Sirf Seller ko Dashboard dikhega --- */}
          {userRole === 'seller' && (
            <Link to="/add-product" className="text-slate-400 hover:text-white font-bold transition-colors flex items-center gap-2 bg-blue-600/10 px-4 py-2 rounded-xl border border-blue-500/20">
              <LayoutDashboard size={18} className="text-blue-500" /> 
              <span className="hidden md:inline text-blue-500">Dashboard</span>
            </Link>
          )}

          {/* Cart Icon (Buyers ke liye zaroori, Sellers bhi dekh sakte hain) */}
          <Link to="/cart" className="relative p-3 bg-white/5 hover:bg-white/10 rounded-2xl transition-all group border border-white/5">
            <ShoppingCart size={22} className="text-white group-hover:scale-110 transition-transform" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-blue-600 text-[10px] font-black h-5 w-5 flex items-center justify-center rounded-full border-2 border-slate-950 text-white">
                {cartCount}
              </span>
            )}
          </Link>

          {/* Logout */}
          <button 
            onClick={handleLogout}
            className="flex items-center gap-2 bg-red-500/10 text-red-500 py-3 px-3 md:px-5 rounded-2xl hover:bg-red-500 hover:text-white transition-all font-bold"
          >
            <LogOut size={20} />
            <span className="hidden md:inline">Logout</span>
          </button>

        </div>
      </div>
    </nav>
  );
};

export default Navbar;