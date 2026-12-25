import React, { useState } from 'react';
import { User, Mail, Lock, UserCircle, ArrowRight } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'buyer' // Default role 'buyer' rakha hai
  });
  
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Backend ko data bhejna
      const response = await axios.post('http://localhost:5000/api/users/register', formData);
      alert(`Registration Successful as ${formData.role.toUpperCase()}! 🎉`);
      navigate('/login');
    } catch (err) {
      alert(err.response?.data?.message || "Registration Failed");
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-slate-900/50 border border-white/5 p-10 rounded-[3rem] shadow-2xl backdrop-blur-xl">
        <h2 className="text-4xl font-black italic tracking-tighter mb-2">JOIN VOCAL.</h2>
        <p className="text-slate-500 mb-8 font-medium">Create your account to start journey.</p>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Name Field */}
          <div className="relative group">
            <User className="absolute left-4 top-4 text-slate-600 group-focus-within:text-blue-500 transition-colors" size={20} />
            <input 
              type="text" 
              placeholder="Full Name"
              required
              className="w-full bg-slate-800/50 border border-white/5 py-4 pl-12 pr-4 rounded-2xl focus:outline-none focus:border-blue-500 transition-all"
              onChange={(e) => setFormData({...formData, name: e.target.value})}
            />
          </div>

          {/* Email Field */}
          <div className="relative group">
            <Mail className="absolute left-4 top-4 text-slate-600 group-focus-within:text-blue-500 transition-colors" size={20} />
            <input 
              type="email" 
              placeholder="Email Address"
              required
              className="w-full bg-slate-800/50 border border-white/5 py-4 pl-12 pr-4 rounded-2xl focus:outline-none focus:border-blue-500 transition-all"
              onChange={(e) => setFormData({...formData, email: e.target.value})}
            />
          </div>

          {/* Role Selection Dropdown (Naya Section) */}
          <div className="relative group">
            <UserCircle className="absolute left-4 top-4 text-slate-600 group-focus-within:text-blue-500 transition-colors" size={20} />
            <select 
              className="w-full bg-slate-800/50 border border-white/5 py-4 pl-12 pr-4 rounded-2xl focus:outline-none focus:border-blue-500 transition-all appearance-none cursor-pointer text-slate-300"
              value={formData.role}
              onChange={(e) => setFormData({...formData, role: e.target.value})}
            >
              <option value="buyer" className="bg-slate-900">I want to Buy (Buyer)</option>
              <option value="seller" className="bg-slate-900">I want to Sell (Seller)</option>
            </select>
          </div>

          {/* Password Field */}
          <div className="relative group">
            <Lock className="absolute left-4 top-4 text-slate-600 group-focus-within:text-blue-500 transition-colors" size={20} />
            <input 
              type="password" 
              placeholder="Create Password"
              required
              className="w-full bg-slate-800/50 border border-white/5 py-4 pl-12 pr-4 rounded-2xl focus:outline-none focus:border-blue-500 transition-all"
              onChange={(e) => setFormData({...formData, password: e.target.value})}
            />
          </div>

          <button className="w-full bg-blue-600 hover:bg-blue-500 py-5 rounded-2xl font-black text-xl flex items-center justify-center gap-2 transition-all shadow-xl shadow-blue-500/20 group">
            Register Now <ArrowRight className="group-hover:translate-x-2 transition-transform" />
          </button>
        </form>

        <p className="mt-8 text-center text-slate-500 font-medium">
          Already have an account? <Link to="/login" className="text-blue-500 hover:underline">Login here</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;