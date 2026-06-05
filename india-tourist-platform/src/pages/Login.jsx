import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaUser, FaEnvelope, FaPhone, FaLock } from 'react-icons/fa';
import { useTourism } from '../context/TourismContext';

const Login = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
  });
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  const { setUser } = useTourism();
  const navigate = useNavigate();
  const BACKEND_URL = 'http://localhost:5000';

  const handleSignUp = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.phone || !formData.password) {
      alert('Please fill in all fields');
      return;
    }

    try {
      const response = await fetch(`${BACKEND_URL}/api/signup`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          password: formData.password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        alert(data.message || 'Signup failed.');
        return;
      }

      setUser({ ...data.user, bookings: [] });
      alert('Account created successfully!');
      setIsLogin(true);
      setFormData({ name: '', email: '', phone: '', password: '' });
    } catch (error) {
      console.error('Signup error:', error);
      alert('Unable to sign up right now. Please try again later.');
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!loginEmail || !loginPassword) {
      alert('Please fill in all fields');
      return;
    }

    try {
      const response = await fetch(`${BACKEND_URL}/api/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: loginEmail,
          password: loginPassword,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        alert(data.message || 'Login failed.');
        return;
      }

      setUser({ ...data.user, bookings: data.bookings || [] });
      alert('Logged in successfully!');
      navigate('/destinations');
      setLoginEmail('');
      setLoginPassword('');
    } catch (error) {
      console.error('Login error:', error);
      alert('Unable to log in right now. Please try again later.');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-secondary to-primary py-12 px-4">
      <div className="max-w-md mx-auto">
        <div className="bg-white rounded-lg shadow-lg p-8">
          {/* Toggle Buttons */}
          <div className="flex space-x-4 mb-8">
            <button
              onClick={() => setIsLogin(true)}
              className={`flex-1 py-2 rounded-lg font-semibold transition ${
                isLogin
                  ? 'bg-primary text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              Login
            </button>
            <button
              onClick={() => setIsLogin(false)}
              className={`flex-1 py-2 rounded-lg font-semibold transition ${
                !isLogin
                  ? 'bg-primary text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              Sign Up
            </button>
          </div>

          {/* Login Form */}
          {isLogin ? (
            <form onSubmit={handleLogin}>
              <h2 className="text-3xl font-bold text-dark mb-6 text-center">Welcome Back</h2>

              <div className="mb-4">
                <label className="block text-gray-700 font-semibold mb-2">Email</label>
                <div className="flex items-center border border-gray-300 rounded-lg p-3">
                  <FaEnvelope className="text-primary mr-3" />
                  <input
                    type="email"
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    placeholder="Enter your email"
                    required
                    className="flex-1 outline-none"
                  />
                </div>
              </div>

              <div className="mb-6">
                <label className="block text-gray-700 font-semibold mb-2">Password</label>
                <div className="flex items-center border border-gray-300 rounded-lg p-3">
                  <FaLock className="text-primary mr-3" />
                  <input
                    type="password"
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder="Enter your password"
                    required
                    className="flex-1 outline-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-primary hover:bg-secondary text-white font-bold py-3 rounded-lg transition mb-4"
              >
                Login
              </button>

              <p className="text-center text-gray-600 text-sm">
                Demo: Use any email and password to login
              </p>
            </form>
          ) : (
            <form onSubmit={handleSignUp}>
              <h2 className="text-3xl font-bold text-dark mb-6 text-center">Create Account</h2>

              <div className="mb-4">
                <label className="block text-gray-700 font-semibold mb-2">Full Name</label>
                <div className="flex items-center border border-gray-300 rounded-lg p-3">
                  <FaUser className="text-primary mr-3" />
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Enter your name"
                    required
                    className="flex-1 outline-none"
                  />
                </div>
              </div>

              <div className="mb-4">
                <label className="block text-gray-700 font-semibold mb-2">Email</label>
                <div className="flex items-center border border-gray-300 rounded-lg p-3">
                  <FaEnvelope className="text-primary mr-3" />
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="Enter your email"
                    required
                    className="flex-1 outline-none"
                  />
                </div>
              </div>

              <div className="mb-4">
                <label className="block text-gray-700 font-semibold mb-2">Phone</label>
                <div className="flex items-center border border-gray-300 rounded-lg p-3">
                  <FaPhone className="text-primary mr-3" />
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="Enter your phone"
                    required
                    className="flex-1 outline-none"
                  />
                </div>
              </div>

              <div className="mb-6">
                <label className="block text-gray-700 font-semibold mb-2">Password</label>
                <div className="flex items-center border border-gray-300 rounded-lg p-3">
                  <FaLock className="text-primary mr-3" />
                  <input
                    type="password"
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    placeholder="Enter your password"
                    required
                    className="flex-1 outline-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-primary hover:bg-secondary text-white font-bold py-3 rounded-lg transition"
              >
                Sign Up
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default Login;
