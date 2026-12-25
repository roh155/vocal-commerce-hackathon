import React from 'react';
import { CheckCircle, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const OrderSuccess = () => {
  return (
    <div className="h-screen bg-slate-950 text-white flex flex-col items-center justify-center gap-6">
      <div className="bg-green-500/20 p-6 rounded-full animate-bounce">
        <CheckCircle size={80} className="text-green-500" />
      </div>
      <h1 className="text-5xl font-black italic tracking-tighter">ORDER PLACED!</h1>
      <p className="text-slate-400 font-medium">Bhai, aapka order confirm ho gaya hai. Hum jaldi hi delivery shuru karenge.</p>
      
      <Link to="/" className="mt-4 flex items-center gap-2 bg-white text-black px-8 py-4 rounded-2xl font-black hover:bg-blue-600 hover:text-white transition-all">
        Continue Shopping <ArrowRight size={20} />
      </Link>
    </div>
  );
};

export default OrderSuccess;