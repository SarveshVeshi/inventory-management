import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Truck, MapPin, Package } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import toast from 'react-hot-toast';

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [showDeliveryAnimation, setShowDeliveryAnimation] = useState(false);
  const { login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setShowDeliveryAnimation(true);
    
    // Simulate delivery animation duration
    setTimeout(() => {
      try {
        const result = login(email, password);
        if (result.success) {
          toast.success('Login successful! Welcome to Darkstore Inventory.');
          // Redirect to dashboard after successful login
          setTimeout(() => {
            navigate('/');
          }, 500);
        } else {
          toast.error(result.error || 'Login failed. Please check your credentials.');
          setShowDeliveryAnimation(false);
        }
      } catch (error) {
        toast.error('An error occurred during login.');
        setShowDeliveryAnimation(false);
      } finally {
        setIsLoading(false);
      }
    }, 3000); // 3 seconds for the animation
  };

  const quickLogin = (email, password) => {
    setEmail(email);
    setPassword(password);
  };

  // Simple Delivery Animation Component
  const DeliveryAnimation = () => (
    <div className="fixed inset-0 bg-white z-50 flex items-center justify-center">
      <div className="text-center">
        {/* Simple Scooter Animation */}
        <div className="relative w-96 h-48 mb-8">
          {/* Road */}
          <div className="absolute bottom-0 left-0 right-0 h-8 bg-gray-800 rounded-full"></div>
          
          {/* Starting Point */}
          <div className="absolute bottom-8 left-4 flex flex-col items-center">
            <MapPin className="w-6 h-6 text-red-500 mb-1" />
            <span className="text-xs text-gray-600">Start</span>
          </div>
          
          {/* Ending Point */}
          <div className="absolute bottom-8 right-4 flex flex-col items-center">
            <MapPin className="w-6 h-6 text-green-500 mb-1" />
            <span className="text-xs text-gray-600">Dashboard</span>
          </div>
          
          {/* Simple Scooter */}
          <div className="absolute bottom-8 left-8 animate-delivery-boy">
            <div className="flex items-center space-x-2">
              {/* Scooter */}
              <div className="relative">
                <div className="w-16 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                  <div className="w-12 h-6 bg-blue-700 rounded-full"></div>
                </div>
                {/* Wheels */}
                <div className="absolute -bottom-2 left-2 w-4 h-4 bg-gray-800 rounded-full"></div>
                <div className="absolute -bottom-2 right-2 w-4 h-4 bg-gray-800 rounded-full"></div>
                {/* Handlebar */}
                <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 w-8 h-1 bg-gray-800 rounded-full"></div>
              </div>
              
              {/* Delivery Boy */}
              <div className="relative">
                <div className="w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center">
                  <div className="w-6 h-6 bg-yellow-500 rounded-full"></div>
                </div>
                {/* Helmet */}
                <div className="absolute -top-1 left-1/2 transform -translate-x-1/2 w-6 h-4 bg-red-500 rounded-full"></div>
                {/* Package */}
                <div className="absolute -top-4 right-0 w-4 h-4 bg-orange-500 rounded"></div>
              </div>
            </div>
          </div>
          
          {/* Simple Progress Bar */}
          <div className="absolute bottom-12 left-12 right-12 h-1 bg-gray-300 rounded-full">
            <div className="h-full bg-blue-500 rounded-full animate-delivery-progress"></div>
          </div>
        </div>
        
        {/* Simple Loading Text */}
        <div className="space-y-2">
          <h3 className="text-xl font-semibold text-gray-900">Delivering Your Dashboard...</h3>
          <p className="text-gray-600">Our delivery boy is on the way!</p>
          <div className="flex items-center justify-center space-x-2 mt-4">
            <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce"></div>
            <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
            <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
          </div>
        </div>
      </div>
    </div>
  );

  if (showDeliveryAnimation) {
    return <DeliveryAnimation />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="max-w-md w-full space-y-8">
        {/* Header */}
        <div className="text-center">
          <div className="mx-auto w-20 h-20 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full flex items-center justify-center mb-6 shadow-lg">
            <Truck className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-4xl font-bold text-gray-900 mb-2">Darkstore Inventory</h2>
          <p className="text-lg text-gray-600">Sign in to your account</p>
        </div>

        {/* Login Form */}
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                Email Address
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                placeholder="Enter your email"
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-semibold text-gray-700 mb-2">
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full px-4 py-3 pr-10 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  placeholder="Enter your password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center"
                >
                  {showPassword ? (
                    <EyeOff className="w-5 h-5 text-gray-400" />
                  ) : (
                    <Eye className="w-5 h-5 text-gray-400" />
                  )}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-3 px-4 rounded-lg font-semibold hover:from-blue-700 hover:to-indigo-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
            >
              {isLoading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>Signing In...</span>
                </>
              ) : (
                <>
                  <Package className="w-5 h-5" />
                  <span>Sign In</span>
                </>
              )}
            </button>
          </form>

          {/* Quick Login Buttons */}
          <div className="mt-8 space-y-4">
            <p className="text-sm text-gray-600 text-center font-medium">Quick Login (Demo)</p>
            <div className="grid grid-cols-1 gap-3">
              <button
                onClick={() => quickLogin('admin@demo.com', 'admin123')}
                className="w-full bg-gradient-to-r from-green-500 to-green-600 text-white py-2 px-4 rounded-lg font-medium hover:from-green-600 hover:to-green-700 transition-all"
              >
                👑 Admin Account
              </button>
              <button
                onClick={() => quickLogin('manager@demo.com', 'manager123')}
                className="w-full bg-gradient-to-r from-purple-500 to-purple-600 text-white py-2 px-4 rounded-lg font-medium hover:from-purple-600 hover:to-purple-700 transition-all"
              >
                👨‍💼 Manager Account
              </button>
              <button
                onClick={() => quickLogin('staff@demo.com', 'staff123')}
                className="w-full bg-gradient-to-r from-orange-500 to-orange-600 text-white py-2 px-4 rounded-lg font-medium hover:from-orange-600 hover:to-orange-700 transition-all"
              >
                👷 Staff Account
              </button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center">
          <p className="text-sm text-gray-500">
            Demo credentials for testing purposes
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
