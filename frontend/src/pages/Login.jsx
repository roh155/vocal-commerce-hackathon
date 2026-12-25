import React, { useState } from 'react';
import { Mail, Lock, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.post('http://localhost:5000/api/users/login', { email, password });
      
      // Data ko storage mein save karein
      localStorage.setItem('token', data.token);
      localStorage.setItem('userRole', data.role);
      localStorage.setItem('userId', data._id); // <--- YEH LINE AAPKE SCREENSHOT MEIN MISSING THI

      alert("Login Successful! 😊");
      navigate('/');
      window.location.reload(); 
      
    } catch (err) {
      alert(err.response?.data?.message || "Invalid Credentials");
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-slate-900/50 border border-white/5 p-10 rounded-[3rem] shadow-2xl backdrop-blur-xl">
        <h2 className="text-4xl font-black italic tracking-tighter mb-2 text-center">Welcome Back</h2>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="relative group">
            <Mail className="absolute left-4 top-4 text-slate-600" size={20} />
            <input type="email" placeholder="Email" className="w-full bg-slate-800/50 border border-white/5 py-4 pl-12 pr-4 rounded-2xl focus:border-blue-500" onChange={(e) => setEmail(e.target.value)} required />
          </div>
          <div className="relative group">
            <Lock className="absolute left-4 top-4 text-slate-600" size={20} />
            <input type="password" placeholder="Password" className="w-full bg-slate-800/50 border border-white/5 py-4 pl-12 pr-4 rounded-2xl focus:border-blue-500" onChange={(e) => setPassword(e.target.value)} required />
          </div>
          <button className="w-full bg-blue-600 hover:bg-blue-500 py-5 rounded-2xl font-black text-xl flex items-center justify-center gap-2 transition-all">
            Sign In <ArrowRight />
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;