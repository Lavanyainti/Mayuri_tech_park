import React, { useState } from 'react';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import building5 from '../assets/building5.png';

const AdminLogin = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    const adminData = { email, password };

    try {
      const userLogin = await axios.post('http://localhost:5009/api/login', adminData);
      if (userLogin.status === 200 || userLogin.status === 201) {
        toast.success('Login success');
        const token = userLogin.data.data.token; // <- get token directly
        console.log("token: ", token);
        localStorage.setItem('userData', JSON.stringify({ token }));
        navigate('/dashboard');
      }
    } catch (err) {
      const errorMessage = err.response?.data?.message || 'Something went wrong!';
      toast.error(errorMessage);
    }
  };

  return (
    <div className="relative flex flex-col w-full min-h-screen items-center justify-center overflow-hidden">

      {/* ---------- BLUR BACKGROUND ---------- */}
      <div className="fixed inset-0 -z-10">
        <img
          src={building5}
          className="w-full h-full object-cover scale-110"
          alt="background"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-white/20 backdrop-blur-sm" />
      </div>

      {/* ---------- HERO / TITLE ---------- */}
      <div className="relative w-full py-8 pt-30 flex items-center justify-center px-6 md:px-5">
        <h1 className="text-4xl md:text-5xl font-bold text-white">
          Admin Login
        </h1>
      </div>

      {/* ---------- LOGIN FORM (GLASS) ---------- */}
      <div className="backdrop-blur-xl bg-white/30 border border-white/30 rounded-2xl shadow-xl p-8 md:p-12 w-full max-w-md mx-4 md:mx-auto">
        <h2 className="text-2xl md:text-3xl font-bold text-center text-blue-900 mb-6">
          Sign in to your account
        </h2>

        <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
          <label className="text-gray-700">Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter Your Email Address"
            className="p-3 rounded-lg border border-white/30 backdrop-blur-md focus:ring-2 focus:ring-blue-500 shadow-md outline-none"
            required
          />

          <label className="text-gray-700 mt-2">Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter Your Password"
            className="p-3 rounded-lg border border-white/30 backdrop-blur-md focus:ring-2 focus:ring-blue-500 shadow-md outline-none"
            required
          />

          
          <button
            type="submit"
            className="bg-blue-900 text-white py-3 rounded-lg hover:bg-blue-800 transition mt-4"
          >
            Sign In
          </button>
        </form>
      </div>
    </div>
  );
};

export default AdminLogin;