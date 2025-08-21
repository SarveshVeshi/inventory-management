// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { Truck, Package, Store, TrendingUp, Shield, Zap, ArrowRight, MapPin } from 'lucide-react';

// const Home = () => {
//   const navigate = useNavigate();
//   const [showCarAnimation, setShowCarAnimation] = useState(false);
//   const [carPopped, setCarPopped] = useState(false);

//   const handleGetStarted = () => {
//     // First, pop the car up
//     setCarPopped(true);
    
//     // After car pops up, start the delivery animation
//     setTimeout(() => {
//       setShowCarAnimation(true);
//     }, 500);
    
//     // After animation completes, navigate to login
//     setTimeout(() => {
//       navigate('/login');
//     }, 3500);
//   };

//   // Car Animation Component
//   const CarAnimation = () => (
//     <div className="fixed inset-0 bg-gradient-to-br from-blue-50 to-indigo-100 z-50 flex items-center justify-center">
//       <div className="text-center">
//         {/* Car Animation */}
//         <div className="relative w-96 h-48 mb-8">
//           {/* Road */}
//           <div className="absolute bottom-0 left-0 right-0 h-8 bg-gray-800 rounded-full"></div>
          
//           {/* Starting Point */}
//           <div className="absolute bottom-8 left-4 flex flex-col items-center">
//             <MapPin className="w-6 h-6 text-red-500 mb-1" />
//             <span className="text-xs text-gray-600">Home</span>
//           </div>
          
//           {/* Ending Point */}
//           <div className="absolute bottom-8 right-4 flex flex-col items-center">
//             <MapPin className="w-6 h-6 text-green-500 mb-1" />
//             <span className="text-xs text-gray-600">Login</span>
//           </div>
          
//           {/* Car */}
//           <div className="absolute bottom-8 left-8 animate-delivery-boy">
//             <div className="relative">
//               {/* Car Body */}
//               <div className="w-20 h-10 bg-blue-600 rounded-lg flex items-center justify-center shadow-lg">
//                 <div className="w-16 h-8 bg-blue-700 rounded-lg"></div>
//               </div>
//               {/* Wheels */}
//               <div className="absolute -bottom-2 left-2 w-5 h-5 bg-gray-800 rounded-full border-2 border-gray-600"></div>
//               <div className="absolute -bottom-2 right-2 w-5 h-5 bg-gray-800 rounded-full border-2 border-gray-600"></div>
//               {/* Windows */}
//               <div className="absolute top-1 left-1 w-4 h-3 bg-blue-300 rounded-sm"></div>
//               <div className="absolute top-1 right-1 w-4 h-3 bg-blue-300 rounded-sm"></div>
//               {/* Headlights */}
//               <div className="absolute top-1 left-0 w-2 h-2 bg-yellow-400 rounded-full"></div>
//               <div className="absolute top-1 right-0 w-2 h-2 bg-yellow-400 rounded-full"></div>
//               {/* Package on top */}
//               <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 w-6 h-4 bg-orange-500 rounded"></div>
//             </div>
//           </div>
          
//           {/* Progress Bar */}
//           <div className="absolute bottom-12 left-12 right-12 h-1 bg-gray-300 rounded-full">
//             <div className="h-full bg-blue-500 rounded-full animate-delivery-progress"></div>
//           </div>
//         </div>
        
//         {/* Loading Text */}
//         <div className="space-y-2">
//           <h3 className="text-xl font-semibold text-gray-900">🚗 Driving to Login...</h3>
//           <p className="text-gray-600">Our car is on the way to get you started!</p>
//           <div className="flex items-center justify-center space-x-2 mt-4">
//             <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce"></div>
//             <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
//             <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );

//   if (showCarAnimation) {
//     return <CarAnimation />;
//   }

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
//       {/* Navigation */}
//       <nav className="px-6 py-4">
//         <div className="max-w-7xl mx-auto flex justify-between items-center">
//           <div className="flex items-center space-x-2">
//             <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
//               <Truck className="w-6 h-6 text-white" />
//             </div>
//             <span className="text-2xl font-bold text-gray-900">Darkstore Inventory</span>
//           </div>
//           <div className="hidden md:flex items-center space-x-6">
//             <a href="#features" className="text-gray-600 hover:text-gray-900 transition-colors">Features</a>
//             <a href="#about" className="text-gray-600 hover:text-gray-900 transition-colors">About</a>
//             <a href="#contact" className="text-gray-600 hover:text-gray-900 transition-colors">Contact</a>
//           </div>
//         </div>
//       </nav>

//       {/* Hero Section */}
//       <div className="px-6 py-20">
//         <div className="max-w-7xl mx-auto text-center">
//           <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6">
//             Modern
//             <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent"> Inventory</span>
//             <br />
//             Management
//           </h1>
//           <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto">
//             Streamline your darkstore operations with real-time tracking, smart analytics, and comprehensive regional management.
//           </p>
          
//           {/* Get Started Button with Hidden Car */}
//           <div className="relative inline-block">
//             <button
//               onClick={handleGetStarted}
//               className="group relative bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:from-blue-700 hover:to-indigo-700 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl flex items-center space-x-3"
//             >
//               <span>Get Started</span>
//               <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
//             </button>
            
//             {/* Hidden Car behind button */}
//             <div className={`absolute inset-0 transition-all duration-500 ${carPopped ? 'scale-150 opacity-100' : 'scale-0 opacity-0'}`}>
//               <div className="w-16 h-8 bg-blue-600 rounded-lg flex items-center justify-center shadow-lg">
//                 <div className="w-12 h-6 bg-blue-700 rounded-lg"></div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Features Section */}
//       <div id="features" className="px-6 py-20 bg-white">
//         <div className="max-w-7xl mx-auto">
//           <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">Powerful Features</h2>
//           <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
//             {/* Feature 1 */}
//             <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-8 rounded-2xl hover:shadow-lg transition-shadow">
//               <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center mb-6">
//                 <Package className="w-8 h-8 text-white" />
//               </div>
//               <h3 className="text-2xl font-semibold text-gray-900 mb-4">Product Assessment</h3>
//               <p className="text-gray-600">Comprehensive product management with quality scoring, expiry tracking, and supplier information.</p>
//             </div>

//             {/* Feature 2 */}
//             <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-8 rounded-2xl hover:shadow-lg transition-shadow">
//               <div className="w-16 h-16 bg-gradient-to-r from-green-600 to-emerald-600 rounded-xl flex items-center justify-center mb-6">
//                 <Store className="w-8 h-8 text-white" />
//               </div>
//               <h3 className="text-2xl font-semibold text-gray-900 mb-4">Inventory Tracking</h3>
//               <p className="text-gray-600">Real-time stock monitoring with alerts for overstock, understock, and low inventory warnings.</p>
//             </div>

//             {/* Feature 3 */}
//             <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-8 rounded-2xl hover:shadow-lg transition-shadow">
//               <div className="w-16 h-16 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl flex items-center justify-center mb-6">
//                 <TrendingUp className="w-8 h-8 text-white" />
//               </div>
//               <h3 className="text-2xl font-semibold text-gray-900 mb-4">Regional Management</h3>
//               <p className="text-gray-600">Multi-location management with performance analytics and regional comparison charts.</p>
//             </div>

//             {/* Feature 4 */}
//             <div className="bg-gradient-to-br from-orange-50 to-red-50 p-8 rounded-2xl hover:shadow-lg transition-shadow">
//               <div className="w-16 h-16 bg-gradient-to-r from-orange-600 to-red-600 rounded-xl flex items-center justify-center mb-6">
//                 <Shield className="w-8 h-8 text-white" />
//               </div>
//               <h3 className="text-2xl font-semibold text-gray-900 mb-4">Secure Access</h3>
//               <p className="text-gray-600">Role-based access control with admin, manager, and staff permissions for secure operations.</p>
//             </div>

//             {/* Feature 5 */}
//             <div className="bg-gradient-to-br from-teal-50 to-cyan-50 p-8 rounded-2xl hover:shadow-lg transition-shadow">
//               <div className="w-16 h-16 bg-gradient-to-r from-teal-600 to-cyan-600 rounded-xl flex items-center justify-center mb-6">
//                 <Zap className="w-8 h-8 text-white" />
//               </div>
//               <h3 className="text-2xl font-semibold text-gray-900 mb-4">Smart Analytics</h3>
//               <p className="text-gray-600">Advanced charts and reports with export capabilities for data-driven decision making.</p>
//             </div>

//             {/* Feature 6 */}
//             <div className="bg-gradient-to-br from-indigo-50 to-blue-50 p-8 rounded-2xl hover:shadow-lg transition-shadow">
//               <div className="w-16 h-16 bg-gradient-to-r from-indigo-600 to-blue-600 rounded-xl flex items-center justify-center mb-6">
//                 <Truck className="w-8 h-8 text-white" />
//               </div>
//               <h3 className="text-2xl font-semibold text-gray-900 mb-4">Darkstore Ready</h3>
//               <p className="text-gray-600">Optimized for darkstore operations with quick delivery tracking and inventory optimization.</p>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Stats Section */}
//       <div className="px-6 py-20 bg-gradient-to-r from-blue-600 to-indigo-600">
//         <div className="max-w-7xl mx-auto">
//           <div className="grid md:grid-cols-4 gap-8 text-center">
//             <div>
//               <div className="text-4xl font-bold text-white mb-2">500+</div>
//               <div className="text-blue-100">Darkstores Managed</div>
//             </div>
//             <div>
//               <div className="text-4xl font-bold text-white mb-2">10K+</div>
//               <div className="text-blue-100">Products Tracked</div>
//             </div>
//             <div>
//               <div className="text-4xl font-bold text-white mb-2">99.9%</div>
//               <div className="text-blue-100">Uptime</div>
//             </div>
//             <div>
//               <div className="text-4xl font-bold text-white mb-2">24/7</div>
//               <div className="text-blue-100">Support</div>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Footer */}
//       <footer className="px-6 py-12 bg-gray-900">
//         <div className="max-w-7xl mx-auto text-center">
//           <div className="flex items-center justify-center space-x-2 mb-6">
//             <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
//               <Truck className="w-5 h-5 text-white" />
//             </div>
//             <span className="text-xl font-bold text-white">Darkstore Inventory</span>
//           </div>
//           <p className="text-gray-400 mb-4">Modern inventory management for the future of retail</p>
//           <div className="text-gray-500 text-sm">
//             © 2024 Darkstore Inventory. All rights reserved.
//           </div>
//         </div>
//       </footer>
//     </div>
//   );
// };

// export default Home;


// vedant new version                                         65  49  1 621951  61  5 49  1 59* 41  521 98  412 

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Truck, Package, Store, TrendingUp, Shield, Zap, ArrowRight, MapPin } from 'lucide-react';

const Home = () => {
  const navigate = useNavigate();
  const [showCarAnimation, setShowCarAnimation] = useState(false);
  const [carPopped, setCarPopped] = useState(false);

  const handleGetStarted = () => {
    setCarPopped(true);
    setTimeout(() => {
      setShowCarAnimation(true);
    }, 500);
    setTimeout(() => {
      navigate('/login');
    }, 3500);
  };

  // Car Animation Component
  const CarAnimation = () => (
    <div className="fixed inset-0 bg-gradient-to-br from-blue-50 to-indigo-100 z-50 flex items-center justify-center">
      <div className="text-center">
        {/* Car Animation */}
        <div className="relative w-96 h-48 mb-8">
          {/* Road */}
          <div className="absolute bottom-0 left-0 right-0 h-8 bg-gray-800 rounded-full"></div>

          {/* Starting Point */}
          <div className="absolute bottom-8 left-4 flex flex-col items-center">
            <MapPin className="w-6 h-6 text-red-500 mb-1" />
            <span className="text-xs text-gray-600">Home</span>
          </div>

          {/* Ending Point */}
          <div className="absolute bottom-8 right-4 flex flex-col items-center">
            <MapPin className="w-6 h-6 text-green-500 mb-1" />
            <span className="text-xs text-gray-600">Login</span>
          </div>

          {/* Car */}
          <div className="absolute bottom-8 left-8 animate-delivery-boy">
            <div className="relative">
              <div className="w-20 h-10 bg-blue-600 rounded-lg flex items-center justify-center shadow-lg">
                <div className="w-16 h-8 bg-blue-700 rounded-lg"></div>
              </div>
              <div className="absolute -bottom-2 left-2 w-5 h-5 bg-gray-800 rounded-full border-2 border-gray-600"></div>
              <div className="absolute -bottom-2 right-2 w-5 h-5 bg-gray-800 rounded-full border-2 border-gray-600"></div>
              <div className="absolute top-1 left-1 w-4 h-3 bg-blue-300 rounded-sm"></div>
              <div className="absolute top-1 right-1 w-4 h-3 bg-blue-300 rounded-sm"></div>
              <div className="absolute top-1 left-0 w-2 h-2 bg-yellow-400 rounded-full"></div>
              <div className="absolute top-1 right-0 w-2 h-2 bg-yellow-400 rounded-full"></div>
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 w-6 h-4 bg-orange-500 rounded"></div>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="absolute bottom-12 left-12 right-12 h-1 bg-gray-300 rounded-full">
            <div className="h-full bg-blue-500 rounded-full animate-delivery-progress"></div>
          </div>
        </div>

        {/* Loading Text */}
        <div className="space-y-2">
          <h3 className="text-xl font-semibold text-gray-900">🚗 Driving to Login...</h3>
          <p className="text-gray-600">Our car is on the way to get you started!</p>
          <div className="flex items-center justify-center space-x-2 mt-4">
            <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce"></div>
            <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
            <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
          </div>
        </div>
      </div>
    </div>
  );

  if (showCarAnimation) {
    return <CarAnimation />;
  }

  return (
    <div className="min-h-screen relative">
      {/* Background Video */}
      <video
        className="bg-video"
        src="/Parcel_Delivery_Video_Ready.mp4"
        autoPlay
        loop
        muted
        playsInline
      />

      {/* Overlay Content */}
      <div className="app-content">
        {/* Navigation */}
        <nav className="px-6 py-4">
          <div className="max-w-7xl mx-auto flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
                <Truck className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold text-white">Darkstore Inventory</span>
            </div>
            <div className="hidden md:flex items-center space-x-6">
              <a href="#features" className="text-gray-200 hover:text-white transition-colors">Features</a>
              <a href="#about" className="text-gray-200 hover:text-white transition-colors">About</a>
              <a href="#contact" className="text-gray-200 hover:text-white transition-colors">Contact</a>
            </div>
          </div>
        </nav>

        {/* Hero Section */}
        <div className="px-6 py-20">
          <div className="max-w-7xl mx-auto text-center">
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
              Modern
              <span className="bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent"> Inventory</span>
              <br />
              Management
            </h1>
            <p className="text-xl md:text-2xl text-gray-200 mb-8 max-w-3xl mx-auto">
              Streamline your darkstore operations with real-time tracking, smart analytics, and comprehensive regional management.
            </p>

            {/* Get Started Button */}
            <div className="relative inline-block group">
              <button
                onClick={handleGetStarted}
                className="relative bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:from-blue-700 hover:to-indigo-700 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl flex items-center space-x-3 z-10"
              >
                <span>Get Started</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              {/* Small Car */}
              <div className={`absolute -top-8 -left-4 transition-all duration-500 ${carPopped ? 'scale-150 opacity-100 translate-x-96' : 'scale-0 opacity-0 group-hover:scale-100 group-hover:opacity-100'}`}>
                <div className="relative">
                  <div className="w-16 h-8 bg-blue-600 rounded-lg flex items-center justify-center shadow-lg">
                    <div className="w-12 h-6 bg-blue-700 rounded-lg"></div>
                  </div>
                  <div className="absolute -bottom-1 left-1 w-3 h-3 bg-gray-800 rounded-full border border-gray-600"></div>
                  <div className="absolute -bottom-1 right-1 w-3 h-3 bg-gray-800 rounded-full border border-gray-600"></div>
                  <div className="absolute top-1 left-1 w-3 h-2 bg-blue-300 rounded-sm"></div>
                  <div className="absolute top-1 right-1 w-3 h-2 bg-blue-300 rounded-sm"></div>
                  <div className="absolute top-1 left-0 w-1.5 h-1.5 bg-yellow-400 rounded-full"></div>
                  <div className="absolute top-1 right-0 w-1.5 h-1.5 bg-yellow-400 rounded-full"></div>
                  <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 w-4 h-3 bg-orange-500 rounded"></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Features Section */}
        <div id="features" className="px-6 py-20 bg-white/80 backdrop-blur-xs rounded-t-2xl">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">Powerful Features</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-8 rounded-2xl hover:shadow-lg transition-shadow">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center mb-6">
                  <Package className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-semibold text-gray-900 mb-4">Product Assessment</h3>
                <p className="text-gray-600">Comprehensive product management with quality scoring, expiry tracking, and supplier information.</p>
              </div>
              <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-8 rounded-2xl hover:shadow-lg transition-shadow">
                <div className="w-16 h-16 bg-gradient-to-r from-green-600 to-emerald-600 rounded-xl flex items-center justify-center mb-6">
                  <Store className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-semibold text-gray-900 mb-4">Inventory Tracking</h3>
                <p className="text-gray-600">Real-time stock monitoring with alerts for overstock, understock, and low inventory warnings.</p>
              </div>
              <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-8 rounded-2xl hover:shadow-lg transition-shadow">
                <div className="w-16 h-16 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl flex items-center justify-center mb-6">
                  <TrendingUp className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-semibold text-gray-900 mb-4">Regional Management</h3>
                <p className="text-gray-600">Multi-location management with performance analytics and regional comparison charts.</p>
              </div>
              <div className="bg-gradient-to-br from-orange-50 to-red-50 p-8 rounded-2xl hover:shadow-lg transition-shadow">
                <div className="w-16 h-16 bg-gradient-to-r from-orange-600 to-red-600 rounded-xl flex items-center justify-center mb-6">
                  <Shield className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-semibold text-gray-900 mb-4">Secure Access</h3>
                <p className="text-gray-600">Role-based access control with admin, manager, and staff permissions for secure operations.</p>
              </div>
              <div className="bg-gradient-to-br from-teal-50 to-cyan-50 p-8 rounded-2xl hover:shadow-lg transition-shadow">
                <div className="w-16 h-16 bg-gradient-to-r from-teal-600 to-cyan-600 rounded-xl flex items-center justify-center mb-6">
                  <Zap className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-semibold text-gray-900 mb-4">Smart Analytics</h3>
                <p className="text-gray-600">Advanced charts and reports with export capabilities for data-driven decision making.</p>
              </div>
              <div className="bg-gradient-to-br from-indigo-50 to-blue-50 p-8 rounded-2xl hover:shadow-lg transition-shadow">
                <div className="w-16 h-16 bg-gradient-to-r from-indigo-600 to-blue-600 rounded-xl flex items-center justify-center mb-6">
                  <Truck className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-semibold text-gray-900 mb-4">Darkstore Ready</h3>
                <p className="text-gray-600">Optimized for darkstore operations with quick delivery tracking and inventory optimization.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="px-6 py-20 bg-gradient-to-r from-blue-600 to-indigo-600">
          <div className="max-w-7xl mx-auto">
            <div className="grid md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-4xl font-bold text-white mb-2">500+</div>
                <div className="text-blue-100">Darkstores Managed</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-white mb-2">10K+</div>
                <div className="text-blue-100">Products Tracked</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-white mb-2">99.9%</div>
                <div className="text-blue-100">Uptime</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-white mb-2">24/7</div>
                <div className="text-blue-100">Support</div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="px-6 py-12 bg-gray-900">
          <div className="max-w-7xl mx-auto text-center">
            <div className="flex items-center justify-center space-x-2 mb-6">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
                <Truck className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-white">Darkstore Inventory</span>
            </div>
            <p className="text-gray-400 mb-4">Modern inventory management for the future of retail</p>
            <div className="text-gray-500 text-sm">
              © 2024 Darkstore Inventory. All rights reserved.
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default Home;

