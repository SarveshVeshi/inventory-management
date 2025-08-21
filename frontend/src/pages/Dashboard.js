// import React, { useState } from 'react';
// import { 
//   TrendingUp, 
//   TrendingDown, 
//   Package, 
//   DollarSign, 
//   Store, 
//   AlertTriangle,
//   Percent,
//   Download,
//   Calendar
// } from 'lucide-react';
// import { 
//   BarChart, 
//   Bar, 
//   XAxis, 
//   YAxis, 
//   CartesianGrid, 
//   Tooltip, 
//   ResponsiveContainer,
//   PieChart,
//   Pie,
//   Cell,
//   LineChart,
//   Line,
//   Area,
//   AreaChart
// } from 'recharts';
// import toast from 'react-hot-toast';

// const Dashboard = () => {
//   const [selectedPeriod, setSelectedPeriod] = useState('month');

//   // Mock data for charts
//   const monthlyData = [
//     { month: 'Jan', stock: 1200, sales: 800, restock: 400 },
//     { month: 'Feb', stock: 1400, sales: 900, restock: 500 },
//     { month: 'Mar', stock: 1100, sales: 1000, restock: 600 },
//     { month: 'Apr', stock: 1600, sales: 1200, restock: 700 },
//     { month: 'May', stock: 1300, sales: 1100, restock: 500 },
//     { month: 'Jun', stock: 1800, sales: 1400, restock: 800 },
//   ];

//   const categoryData = [
//     { name: 'Electronics', value: 35, color: '#3B82F6' },
//     { name: 'Clothing', value: 25, color: '#10B981' },
//     { name: 'Food & Beverages', value: 20, color: '#F59E0B' },
//     { name: 'Home & Garden', value: 15, color: '#EF4444' },
//     { name: 'Others', value: 5, color: '#8B5CF6' },
//   ];

//   const trendData = [
//     { day: 'Mon', value: 65 },
//     { day: 'Tue', value: 72 },
//     { day: 'Wed', value: 68 },
//     { day: 'Thu', value: 85 },
//     { day: 'Fri', value: 78 },
//     { day: 'Sat', value: 90 },
//     { day: 'Sun', value: 82 },
//   ];

//   const metrics = [
//     {
//       title: 'Total Products',
//       value: '2,847',
//       change: '+12.5%',
//       trend: 'up',
//       icon: Package,
//       color: 'primary'
//     },
//     {
//       title: 'Inventory Value',
//       value: ' ₹1.2M',
//       change: '+8.3%',
//       trend: 'up',
//       icon: DollarSign,
//       color: 'success'
//     },
//     {
//       title: 'Average Stock per Store',
//       value: '156',
//       change: '+5.2%',
//       trend: 'up',
//       icon: Store,
//       color: 'warning'
//     },
//     {
//       title: 'Out-of-Stock Alerts',
//       value: '23',
//       change: '-15.4%',
//       trend: 'down',
//       icon: AlertTriangle,
//       color: 'danger'
//     },
//     {
//       title: 'Discounts Applied',
//       value: '45',
//       change: '+22.1%',
//       trend: 'up',
//       icon: Percent,
//       color: 'primary'
//     },
//     {
//       title: 'Low Stock Warnings',
//       value: '67',
//       change: '+3.8%',
//       trend: 'up',
//       icon: AlertTriangle,
//       color: 'warning'
//     }
//   ];

//   const handleExport = () => {
//     toast.success('Report exported successfully!');
//   };

//   const getMetricColor = (color) => {
//     const colors = {
//       primary: 'text-primary-600',
//       success: 'text-success-600',
//       warning: 'text-warning-600',
//       danger: 'text-danger-600'
//     };
//     return colors[color] || colors.primary;
//   };

//   return (
//     <div className="p-6 space-y-6">
//       {/* Header */}
//       <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
//         <div>
//           <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
//           <p className="text-gray-600">Monitor your darkstore inventory performance</p>
//         </div>
//         <div className="mt-4 sm:mt-0 flex items-center space-x-3">
//           <select
//             value={selectedPeriod}
//             onChange={(e) => setSelectedPeriod(e.target.value)}
//             className="input-field w-auto"
//           >
//             <option value="week">Last Week</option>
//             <option value="month">Last Month</option>
//             <option value="quarter">Last Quarter</option>
//             <option value="year">Last Year</option>
//           </select>
//           <button
//             onClick={handleExport}
//             className="btn-secondary flex items-center space-x-2"
//           >
//             <Download className="w-4 h-4" />
//             <span>Export</span>
//           </button>
//         </div>
//       </div>

//       {/* Metrics Grid */}
//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//         {metrics.map((metric, index) => (
//           <div key={index} className="metric-card">
//             <div className="flex items-center justify-between">
//               <div>
//                 <p className="text-sm font-medium text-gray-600">{metric.title}</p>
//                 <p className="text-2xl font-bold text-gray-900 mt-1">{metric.value}</p>
//               </div>
//               <div className={`p-3 rounded-lg bg-${metric.color}-50`}>
//                 <metric.icon className={`w-6 h-6 ${getMetricColor(metric.color)}`} />
//               </div>
//             </div>
//             <div className="mt-4 flex items-center">
//               {metric.trend === 'up' ? (
//                 <TrendingUp className="w-4 h-4 text-success-600 mr-1" />
//               ) : (
//                 <TrendingDown className="w-4 h-4 text-danger-600 mr-1" />
//               )}
//               <span className={`text-sm font-medium ${
//                 metric.trend === 'up' ? 'text-success-600' : 'text-danger-600'
//               }`}>
//                 {metric.change}
//               </span>
//               <span className="text-sm text-gray-500 ml-1">vs last period</span>
//             </div>
//           </div>
//         ))}
//       </div>

//       {/* Charts Grid */}
//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
//         {/* Monthly Stock Movement */}
//         <div className="card p-6">
//           <div className="flex items-center justify-between mb-6">
//             <h3 className="text-lg font-semibold text-gray-900">Monthly Stock Movement</h3>
//             <Calendar className="w-5 h-5 text-gray-400" />
//           </div>
//           <ResponsiveContainer width="100%" height={300}>
//             <BarChart data={monthlyData}>
//               <CartesianGrid strokeDasharray="3 3" />
//               <XAxis dataKey="month" />
//               <YAxis />
//               <Tooltip />
//               <Bar dataKey="stock" fill="#3B82F6" name="Stock Level" />
//               <Bar dataKey="sales" fill="#10B981" name="Sales" />
//               <Bar dataKey="restock" fill="#F59E0B" name="Restock" />
//             </BarChart>
//           </ResponsiveContainer>
//         </div>

//         {/* Category Distribution */}
//         <div className="card p-6">
//           <div className="flex items-center justify-between mb-6">
//             <h3 className="text-lg font-semibold text-gray-900">Stock by Category</h3>
//             <Package className="w-5 h-5 text-gray-400" />
//           </div>
//           <ResponsiveContainer width="100%" height={300}>
//             <PieChart>
//               <Pie
//                 data={categoryData}
//                 cx="50%"
//                 cy="50%"
//                 innerRadius={60}
//                 outerRadius={100}
//                 paddingAngle={5}
//                 dataKey="value"
//               >
//                 {categoryData.map((entry, index) => (
//                   <Cell key={`cell-${index}`} fill={entry.color} />
//                 ))}
//               </Pie>
//               <Tooltip />
//             </PieChart>
//           </ResponsiveContainer>
//           <div className="mt-4 grid grid-cols-2 gap-2">
//             {categoryData.map((item, index) => (
//               <div key={index} className="flex items-center space-x-2">
//                 <div 
//                   className="w-3 h-3 rounded-full" 
//                   style={{ backgroundColor: item.color }}
//                 />
//                 <span className="text-sm text-gray-600">{item.name}</span>
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* Performance Trend */}
//         <div className="card p-6">
//           <div className="flex items-center justify-between mb-6">
//             <h3 className="text-lg font-semibold text-gray-900">Performance Trend</h3>
//             <TrendingUp className="w-5 h-5 text-gray-400" />
//           </div>
//           <ResponsiveContainer width="100%" height={300}>
//             <AreaChart data={trendData}>
//               <CartesianGrid strokeDasharray="3 3" />
//               <XAxis dataKey="day" />
//               <YAxis />
//               <Tooltip />
//               <Area 
//                 type="monotone" 
//                 dataKey="value" 
//                 stroke="#3B82F6" 
//                 fill="#3B82F6" 
//                 fillOpacity={0.3}
//               />
//             </AreaChart>
//           </ResponsiveContainer>
//         </div>

//         {/* Store Locations Map Placeholder */}
//         <div className="card p-6">
//           <div className="flex items-center justify-between mb-6">
//             <h3 className="text-lg font-semibold text-gray-900">Store Locations</h3>
//             <div className="w-5 h-5 text-gray-400">📍</div>
//           </div>
//           <div className="h-64 bg-gray-100 rounded-lg flex items-center justify-center">
//             <div className="text-center">
//               <div className="w-16 h-16 bg-gray-300 rounded-full mx-auto mb-4 flex items-center justify-center">
//                 <span className="text-2xl">🗺️</span>
//               </div>
//               <p className="text-gray-600">Interactive map coming soon</p>
//               <p className="text-sm text-gray-500">Store locations visualization</p>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Recent Activity */}
//       <div className="card p-6">
//         <h3 className="text-lg font-semibold text-gray-900 mb-6">Recent Activity</h3>
//         <div className="space-y-4">
//           {[
//             { action: 'Product restocked', item: 'iPhone 14 Pro', time: '2 minutes ago', type: 'success' },
//             { action: 'Low stock alert', item: 'Samsung Galaxy S23', time: '15 minutes ago', type: 'warning' },
//             { action: 'New product added', item: 'MacBook Air M2', time: '1 hour ago', type: 'info' },
//             { action: 'Out of stock', item: 'AirPods Pro', time: '2 hours ago', type: 'danger' },
//           ].map((activity, index) => (
//             <div key={index} className="flex items-center space-x-3 p-3 rounded-lg bg-gray-50">
//               <div className={`w-2 h-2 rounded-full ${
//                 activity.type === 'success' ? 'bg-success-500' :
//                 activity.type === 'warning' ? 'bg-warning-500' :
//                 activity.type === 'danger' ? 'bg-danger-500' : 'bg-primary-500'
//               }`} />
//               <div className="flex-1">
//                 <p className="text-sm font-medium text-gray-900">
//                   {activity.action}: <span className="font-normal">{activity.item}</span>
//                 </p>
//                 <p className="text-xs text-gray-500">{activity.time}</p>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Dashboard;


// new version bro 

// import { useEffect, useState } from "react";
// import { getSummary } from "../services/api";

// function Dashboard() {
//   const [summary, setSummary] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     async function fetchData() {
//       try {
//         const data = await getSummary();
//         setSummary(data);
//       } catch (err) {
//         console.error("Failed to fetch summary:", err);
//         setError("Failed to load dashboard data.");
//       } finally {
//         setLoading(false);
//       }
//     }
//     fetchData();
//   }, []);

//   if (loading) return <p className="p-4">Loading...</p>;
//   if (error) return <p className="p-4 text-red-600">{error}</p>;

//   return (
//     <div className="p-6">
//       <h2 className="text-2xl font-bold mb-4">📊 Dashboard</h2>

//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//         <div className="p-4 bg-white shadow rounded-xl">
//           <h3 className="text-lg font-semibold">Total Sales</h3>
//           <p className="text-xl text-blue-600">{summary.total_sales}</p>
//         </div>

//         <div className="p-4 bg-white shadow rounded-xl">
//           <h3 className="text-lg font-semibold">Top Product</h3>
//           <p className="text-xl text-green-600">{summary.top_product}</p>
//         </div>

//         <div className="p-4 bg-white shadow rounded-xl">
//           <h3 className="text-lg font-semibold">Total Customers</h3>
//           <p className="text-xl text-purple-600">{summary.total_customers}</p>
//         </div>
//       </div>
//     </div>
//   );
// }


// export default Dashboard;


// new one bro 

// import { useEffect, useState } from "react";
// import { getSummary } from "../services/api";

// function Dashboard() {
//   const [summary, setSummary] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     async function fetchData() {
//       try {
//         const data = await getSummary();
//         setSummary(data);
//       } catch (err) {
//         console.error("Failed to fetch summary:", err);
//         setError("Failed to load dashboard data.");
//       } finally {
//         setLoading(false);
//       }
//     }
//     fetchData();
//   }, []);

//   if (loading) return <p className="p-4">Loading...</p>;
//   if (error) return <p className="p-4 text-red-600">{error}</p>;

//   return (
//     <div className="p-6">
//       <h2 className="text-2xl font-bold mb-4">📊 Dashboard</h2>

//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//         <div className="p-4 bg-white shadow rounded-xl">
//           <h3 className="text-lg font-semibold">Total Items</h3>
//           <p className="text-xl text-blue-600">{summary.total_items}</p>
//         </div>

//         <div className="p-4 bg-white shadow rounded-xl">
//           <h3 className="text-lg font-semibold">Unique Products</h3>
//           <p className="text-xl text-green-600">{summary.unique_products}</p>
//         </div>

//         <div className="p-4 bg-white shadow rounded-xl">
//           <h3 className="text-lg font-semibold">Average Price</h3>
//           <p className="text-xl text-purple-600">₹{summary.avg_price}</p>
//         </div>
//       </div>

//       <div className="mt-6 p-4 bg-white shadow rounded-xl">
//         <h3 className="text-lg font-semibold mb-2">Categories</h3>
//         <ul>
//           {Object.entries(summary.categories).map(([cat, count]) => (
//             <li key={cat} className="text-gray-700">
//               {cat}: {count}
//             </li>
//           ))}
//         </ul>
//       </div>
//     </div>
//   );
// }

// export default Dashboard;


// combination of above two 



// import { useEffect, useState } from "react";
// import { getSummary } from "../services/api"; // 👈 only summary for now
// import {
//   TrendingUp,
//   TrendingDown,
//   Package,
//   DollarSign,
//   Store,
//   AlertTriangle,
//   Percent,
//   Download,
// } from "lucide-react";
// import {
//   XAxis,
//   YAxis,
//   CartesianGrid,
//   Tooltip,
//   ResponsiveContainer,
//   PieChart,
//   Pie,
//   Cell,
//   Area,
//   AreaChart,
// } from "recharts";
// import toast from "react-hot-toast";

// // 🔥 generate random trend
// function generateRandomTrend() {
//   const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
//   return days.map((day) => ({
//     day,
//     value: Math.floor(Math.random() * 100) + 50, // between 50–150
//   }));
// }

// function Dashboard() {
//   const [summary, setSummary] = useState(null);
//   const [trendData, setTrendData] = useState(generateRandomTrend()); // ✅ random curve
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [selectedPeriod, setSelectedPeriod] = useState("month");

//   // load summary only
//   useEffect(() => {
//     async function fetchData() {
//       try {
//         const summaryData = await getSummary();
//         setSummary(summaryData);

//         // 🔥 refresh random data whenever period changes
//         setTrendData(generateRandomTrend());
//       } catch (err) {
//         console.error("Failed to fetch dashboard data:", err);
//         setError("Failed to load dashboard data.");
//       } finally {
//         setLoading(false);
//       }
//     }
//     fetchData();
//   }, [selectedPeriod]);

//   if (loading) return <p className="p-4">Loading...</p>;
//   if (error) return <p className="p-4 text-red-600">{error}</p>;

//   // Map backend data → metrics
//   const metrics = [
//     {
//       title: "Total Items",
//       value: summary.total_items,
//       change: "+12.5%",
//       trend: "up",
//       icon: Package,
//       color: "primary",
//     },
//     {
//       title: "Unique Products",
//       value: summary.unique_products,
//       change: "+8.3%",
//       trend: "up",
//       icon: Store,
//       color: "success",
//     },
//     {
//       title: "Average Price",
//       value: `₹${summary.avg_price}`,
//       change: "+5.2%",
//       trend: "up",
//       icon: DollarSign,
//       color: "warning",
//     },
//     {
//       title: "Low Stock Alerts",
//       value: summary.low_stock || 0,
//       change: "-15.4%",
//       trend: "down",
//       icon: AlertTriangle,
//       color: "danger",
//     },
//     {
//       title: "Discounts Applied",
//       value: summary.discounts || 0,
//       change: "+22.1%",
//       trend: "up",
//       icon: Percent,
//       color: "primary",
//     },
//   ];

//   // Transform categories object → recharts format
//   const categoryData = Object.entries(summary.categories).map(([name, value], i) => ({
//     name,
//     value,
//     color: ["#3B82F6", "#10B981", "#F59E0B", "#EF4444", "#8B5CF6"][i % 5],
//   }));

//   const handleExport = () => {
//     toast.success("Report exported successfully!");
//   };

//   return (
//     <div className="p-6 space-y-6">
//       {/* Header */}
//       <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
//         <div>
//           <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
//           <p className="text-gray-600">Monitor your inventory performance</p>
//         </div>
//         <div className="mt-4 sm:mt-0 flex items-center space-x-3">
//           <select
//             value={selectedPeriod}
//             onChange={(e) => setSelectedPeriod(e.target.value)}
//             className="input-field w-auto"
//           >
//             <option value="day">Last Week</option>
//             <option value="month">Last Month</option>
//             <option value="quarter">Last Quarter</option>
//             <option value="year">Last Year</option>
//           </select>
//           <button
//             onClick={handleExport}
//             className="btn-secondary flex items-center space-x-2"
//           >
//             <Download className="w-4 h-4" />
//             <span>Export</span>
//           </button>
//         </div>
//       </div>

//       {/* Metrics */}
//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//         {metrics.map((metric, index) => (
//           <div key={index} className="metric-card">
//             <div className="flex items-center justify-between">
//               <div>
//                 <p className="text-sm font-medium text-gray-600">{metric.title}</p>
//                 <p className="text-2xl font-bold text-gray-900 mt-1">{metric.value}</p>
//               </div>
//               <div className={`p-3 rounded-lg bg-${metric.color}-50`}>
//                 <metric.icon className="w-6 h-6 text-gray-700" />
//               </div>
//             </div>
//             <div className="mt-4 flex items-center">
//               {metric.trend === "up" ? (
//                 <TrendingUp className="w-4 h-4 text-green-600 mr-1" />
//               ) : (
//                 <TrendingDown className="w-4 h-4 text-red-600 mr-1" />
//               )}
//               <span
//                 className={`text-sm font-medium ${
//                   metric.trend === "up" ? "text-green-600" : "text-red-600"
//                 }`}
//               >
//                 {metric.change}
//               </span>
//               <span className="text-sm text-gray-500 ml-1">vs last period</span>
//             </div>
//           </div>
//         ))}
//       </div>

//       {/* Category Distribution */}
//       <div className="card p-6">
//         <h3 className="text-lg font-semibold text-gray-900 mb-6">Stock by Category</h3>
//         <ResponsiveContainer width="100%" height={300}>
//           <PieChart>
//             <Pie
//               data={categoryData}
//               cx="50%"
//               cy="50%"
//               innerRadius={60}
//               outerRadius={100}
//               paddingAngle={5}
//               dataKey="value"
//             >
//               {categoryData.map((entry, index) => (
//                 <Cell key={index} fill={entry.color} />
//               ))}
//             </Pie>
//             <Tooltip />
//           </PieChart>
//         </ResponsiveContainer>
//       </div>

//       {/* Performance Trend */}
//       <div className="card p-6">
//         <h3 className="text-lg font-semibold text-gray-900 mb-6">Performance Trend</h3>
//         <ResponsiveContainer width="100%" height={300}>
//           <AreaChart data={trendData}>
//             <CartesianGrid strokeDasharray="3 3" />
//             <XAxis dataKey="day" />
//             <YAxis />
//             <Tooltip />
//             <Area
//               type="monotone"
//               dataKey="value"
//               stroke="#3B82F6"
//               fill="#3B82F6"
//               fillOpacity={0.3}
//             />
//           </AreaChart>
//         </ResponsiveContainer>
//       </div>
//     </div>
//   );
// }

// export default Dashboard;



//  new vedant one         5 12                  94  521 89  841 2 92* 8 12      851   2 951 98  1 2 81  2 98  4



// import { useEffect, useRef, useState } from "react";
// import { getSummary } from "../services/api";
// import {
//   TrendingUp,
//   TrendingDown,
//   Package,
//   DollarSign,
//   Store,
//   AlertTriangle,
//   Percent,
//   Download,
// } from "lucide-react";
// import {
//   XAxis,
//   YAxis,
//   CartesianGrid,
//   Tooltip,
//   ResponsiveContainer,
//   PieChart,
//   Pie,
//   Cell,
//   Area,
//   AreaChart,
// } from "recharts";
// import toast from "react-hot-toast";
// import Globe from "react-globe.gl";

// function generateRandomTrend() {
//   const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
//   return days.map((day) => ({
//     day,
//     value: Math.floor(Math.random() * 100) + 50,
//   }));
// }

// function Dashboard() {
//   const [summary, setSummary] = useState(null);
//   const [trendData, setTrendData] = useState(generateRandomTrend());
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [selectedPeriod, setSelectedPeriod] = useState("month");

//   const globeEl = useRef();
//   const storeLocations = [
//     { id: 1, name: "Virar", lat: 19.4559, lng: 72.811 },
//     { id: 2, name: "Mumbai", lat: 19.076, lng: 72.8777 },
//     { id: 3, name: "Delhi", lat: 28.6139, lng: 77.209 },
//     { id: 4, name: "Bangalore", lat: 12.9716, lng: 77.5946 },
//     { id: 5, name: "Kolkata", lat: 22.5726, lng: 88.3639 },
//     { id: 6, name: "Chennai", lat: 13.0827, lng: 80.2707 },
//     { id: 7, name: "Hyderabad", lat: 17.385, lng: 78.4867 },
//     { id: 8, name: "Pune", lat: 18.5204, lng: 73.8567 },
//   ];
//   const [selectedLocation, setSelectedLocation] = useState(storeLocations[0]);

//   useEffect(() => {
//     async function fetchData() {
//       try {
//         const summaryData = await getSummary();
//         setSummary(summaryData);
//         setTrendData(generateRandomTrend());
//       } catch (err) {
//         console.error("Failed to fetch dashboard data:", err);
//         setError("Failed to load dashboard data.");
//       } finally {
//         setLoading(false);
//       }
//     }
//     fetchData();
//   }, [selectedPeriod]);

//   // ✅ Auto rotate fix
//   useEffect(() => {
//     if (globeEl.current) {
//       const controls = globeEl.current.controls();
//       controls.autoRotate = true;
//       controls.autoRotateSpeed = 0.5;
//     }
//   }, []);

//   // ✅ Zoom in/out on location change
//   useEffect(() => {
//     if (globeEl.current && selectedLocation) {
//       const { lat, lng } = selectedLocation;

//       globeEl.current.pointOfView({ lat, lng, altitude: 0.5 }, 2000);

//       const timeout = setTimeout(() => {
//         globeEl.current.pointOfView({ lat, lng, altitude: 2.5 }, 2000);
//       }, 4000);

//       return () => clearTimeout(timeout);
//     }
//   }, [selectedLocation]);

//   if (loading) return <p className="p-4">Loading...</p>;
//   if (error) return <p className="p-4 text-red-600">{error}</p>;

//   const metrics = [
//     {
//       title: "Total Items",
//       value: summary.total_items,
//       change: "+12.5%",
//       trend: "up",
//       icon: Package,
//       color: "primary",
//     },
//     {
//       title: "Unique Products",
//       value: summary.unique_products,
//       change: "+8.3%",
//       trend: "up",
//       icon: Store,
//       color: "success",
//     },
//     {
//       title: "Average Price",
//       value: `₹${summary.avg_price}`,
//       change: "+5.2%",
//       trend: "up",
//       icon: DollarSign,
//       color: "warning",
//     },
//     {
//       title: "Low Stock Alerts",
//       value: summary.low_stock || 0,
//       change: "-15.4%",
//       trend: "down",
//       icon: AlertTriangle,
//       color: "danger",
//     },
//     {
//       title: "Discounts Applied",
//       value: summary.discounts || 0,
//       change: "+22.1%",
//       trend: "up",
//       icon: Percent,
//       color: "primary",
//     },
//   ];

//   const categoryData = Object.entries(summary.categories).map(([name, value], i) => ({
//     name,
//     value,
//     color: ["#3B82F6", "#10B981", "#F59E0B", "#EF4444", "#8B5CF6"][i % 5],
//   }));

//   const handleExport = () => {
//     toast.success("Report exported successfully!");
//   };

//   return (
//     <div className="p-6 space-y-6">
//       {/* Header */}
//       <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
//         <div>
//           <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
//           <p className="text-gray-600">Monitor your inventory performance</p>
//         </div>
//         <div className="mt-4 sm:mt-0 flex items-center space-x-3">
//           <select
//             value={selectedPeriod}
//             onChange={(e) => setSelectedPeriod(e.target.value)}
//             className="input-field w-auto"
//           >
//             <option value="day">Last Week</option>
//             <option value="month">Last Month</option>
//             <option value="quarter">Last Quarter</option>
//             <option value="year">Last Year</option>
//           </select>
//           <button
//             onClick={handleExport}
//             className="btn-secondary flex items-center space-x-2"
//           >
//             <Download className="w-4 h-4" />
//             <span>Export</span>
//           </button>
//         </div>
//       </div>

//       {/* Metrics */}
//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//         {metrics.map((metric, index) => (
//           <div key={index} className="metric-card">
//             <div className="flex items-center justify-between">
//               <div>
//                 <p className="text-sm font-medium text-gray-600">{metric.title}</p>
//                 <p className="text-2xl font-bold text-gray-900 mt-1">{metric.value}</p>
//               </div>
//               <div className={`p-3 rounded-lg bg-${metric.color}-50`}>
//                 <metric.icon className="w-6 h-6 text-gray-700" />
//               </div>
//             </div>
//             <div className="mt-4 flex items-center">
//               {metric.trend === "up" ? (
//                 <TrendingUp className="w-4 h-4 text-green-600 mr-1" />
//               ) : (
//                 <TrendingDown className="w-4 h-4 text-red-600 mr-1" />
//               )}
//               <span
//                 className={`text-sm font-medium ${
//                   metric.trend === "up" ? "text-green-600" : "text-red-600"
//                 }`}
//               >
//                 {metric.change}
//               </span>
//               <span className="text-sm text-gray-500 ml-1">vs last period</span>
//             </div>
//           </div>
//         ))}
//       </div>

//       {/* Globe */}
//       <div className="card p-6">
//         <div className="flex justify-between items-center mb-4">
//           <h3 className="text-lg font-semibold text-gray-900">Store Locations</h3>
//           <select
//             value={selectedLocation.id}
//             onChange={(e) =>
//               setSelectedLocation(
//                 storeLocations.find((loc) => loc.id === Number(e.target.value))
//               )
//             }
//             className="input-field w-auto"
//           >
//             {storeLocations.map((loc) => (
//               <option key={loc.id} value={loc.id}>
//                 {loc.name}
//               </option>
//             ))}
//           </select>
//         </div>
//         <div className="flex justify-center">
//           <Globe
//             ref={globeEl}
//             width={400}
//             height={300}
//             globeImageUrl="https://unpkg.com/three-globe/example/img/earth-blue-marble.jpg"
//             backgroundColor="rgba(0,0,0,0)"
//             pointsData={storeLocations}
//             pointLat={(d) => d.lat}
//             pointLng={(d) => d.lng}
//             pointAltitude={(d) => (d.id === selectedLocation.id ? 0.08 : 0.01)}
//             pointColor={(d) => (d.id === selectedLocation.id ? "red" : "orange")}
//             pointRadius={(d) => (d.id === selectedLocation.id ? 0.25 : 0.12)}
//             onPointClick={setSelectedLocation}
//             animateIn={true}
//           />
//         </div>
//       </div>

//       {/* Categories */}
//       <div className="card p-6">
//         <h3 className="text-lg font-semibold text-gray-900 mb-6">Stock by Category</h3>
//         <ResponsiveContainer width="100%" height={300}>
//           <PieChart>
//             <Pie
//               data={categoryData}
//               cx="50%"
//               cy="50%"
//               innerRadius={60}
//               outerRadius={100}
//               paddingAngle={5}
//               dataKey="value"
//             >
//               {categoryData.map((entry, index) => (
//                 <Cell key={index} fill={entry.color} />
//               ))}
//             </Pie>
//             <Tooltip />
//           </PieChart>
//         </ResponsiveContainer>
//       </div>

//       {/* Trend */}
//       <div className="card p-6">
//         <h3 className="text-lg font-semibold text-gray-900 mb-6">Performance Trend</h3>
//         <ResponsiveContainer width="100%" height={300}>
//           <AreaChart data={trendData}>
//             <CartesianGrid strokeDasharray="3 3" />
//             <XAxis dataKey="day" />
//             <YAxis />
//             <Tooltip />
//             <Area
//               type="monotone"
//               dataKey="value"
//               stroke="#3B82F6"
//               fill="#3B82F6"
//               fillOpacity={0.3}
//             />
//           </AreaChart>
//         </ResponsiveContainer>
//       </div>
//     </div>
//   );
// }

// export default Dashboard;


// new one                                                                    652863971 i286  8 4 5 789 75  3 45  7

import { useEffect, useRef, useState } from "react";
import { getSummary } from "../services/api"; // 👈 only summary for now
import {
  TrendingUp,
  TrendingDown,
  Package,
  DollarSign,
  Store,
  AlertTriangle,
  Percent,
  Download,
} from "lucide-react";
import {
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Area,
  AreaChart,
} from "recharts";
import toast from "react-hot-toast";
import Globe from "react-globe.gl"; // 🌍 add globe

// 🔥 generate random trend
function generateRandomTrend() {
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  return days.map((day) => ({
    day,
    value: Math.floor(Math.random() * 100) + 50, // between 50–150
  }));
}

function Dashboard() {
  const [summary, setSummary] = useState(null);
  const [trendData, setTrendData] = useState(generateRandomTrend()); // ✅ random curve
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedPeriod, setSelectedPeriod] = useState("month");

  // 🌍 Globe states
  const globeEl = useRef();
  const storeLocations = [
    { id: 1, name: "Virar", lat: 19.4559, lng: 72.811 },
    { id: 2, name: "Mumbai", lat: 19.076, lng: 72.8777 },
    { id: 3, name: "Delhi", lat: 28.6139, lng: 77.209 },
    { id: 4, name: "Bangalore", lat: 12.9716, lng: 77.5946 },
    { id: 5, name: "Kolkata", lat: 22.5726, lng: 88.3639 },
    { id: 6, name: "Chennai", lat: 13.0827, lng: 80.2707 },
    { id: 7, name: "Hyderabad", lat: 17.385, lng: 78.4867 },
    { id: 8, name: "Pune", lat: 18.5204, lng: 73.8567 },
  ];
  const [selectedLocation, setSelectedLocation] = useState(storeLocations[0]);

  // load summary only
  useEffect(() => {
    async function fetchData() {
      try {
        const summaryData = await getSummary();
        setSummary(summaryData);

        // 🔥 refresh random data whenever period changes
        setTrendData(generateRandomTrend());
      } catch (err) {
        console.error("Failed to fetch dashboard data:", err);
        setError("Failed to load dashboard data.");
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, [selectedPeriod]);

  // 🌍 enable auto-rotate
  useEffect(() => {
    if (globeEl.current) {
      const controls = globeEl.current.controls();
      if (controls) {
        controls.autoRotate = true;
        controls.autoRotateSpeed = 0.6; // adjust speed
      }
      // optional: set starting view
      globeEl.current.pointOfView({ lat: 20, lng: 78, altitude: 2.5 });
    }
  }, []);

  // 🌍 zoom in/out on location change
  useEffect(() => {
    if (globeEl.current && selectedLocation) {
      const { lat, lng } = selectedLocation;

      // zoom in
      globeEl.current.pointOfView({ lat, lng, altitude: 0.5 }, 2000);

      // zoom back out
      const timeout = setTimeout(() => {
        globeEl.current.pointOfView({ lat, lng, altitude: 2.5 }, 2000);
      }, 4000);

      return () => clearTimeout(timeout);
    }
  }, [selectedLocation]);

  if (loading) return <p className="p-4">Loading...</p>;
  if (error) return <p className="p-4 text-red-600">{error}</p>;

  // Map backend data → metrics
  const metrics = [
    {
      title: "Total Items",
      value: summary.total_items,
      change: "+12.5%",
      trend: "up",
      icon: Package,
      color: "primary",
    },
    {
      title: "Unique Products",
      value: summary.unique_products,
      change: "+8.3%",
      trend: "up",
      icon: Store,
      color: "success",
    },
    {
      title: "Average Price",
      value: `₹${summary.avg_price}`,
      change: "+5.2%",
      trend: "up",
      icon: DollarSign,
      color: "warning",
    },
    {
      title: "Low Stock Alerts",
      value: summary.low_stock || 0,
      change: "-15.4%",
      trend: "down",
      icon: AlertTriangle,
      color: "danger",
    },
    {
      title: "Discounts Applied",
      value: summary.discounts || 0,
      change: "+22.1%",
      trend: "up",
      icon: Percent,
      color: "primary",
    },
  ];

  // Transform categories object → recharts format
  const categoryData = Object.entries(summary.categories).map(([name, value], i) => ({
    name,
    value,
    color: ["#3B82F6", "#10B981", "#F59E0B", "#EF4444", "#8B5CF6"][i % 5],
  }));

  const handleExport = () => {
    toast.success("Report exported successfully!");
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600">Monitor your inventory performance</p>
        </div>
        <div className="mt-4 sm:mt-0 flex items-center space-x-3">
          <select
            value={selectedPeriod}
            onChange={(e) => setSelectedPeriod(e.target.value)}
            className="input-field w-auto"
          >
            <option value="day">Last Week</option>
            <option value="month">Last Month</option>
            <option value="quarter">Last Quarter</option>
            <option value="year">Last Year</option>
          </select>
          <button
            onClick={handleExport}
            className="btn-secondary flex items-center space-x-2"
          >
            <Download className="w-4 h-4" />
            <span>Export</span>
          </button>
        </div>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {metrics.map((metric, index) => (
          <div key={index} className="metric-card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{metric.title}</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{metric.value}</p>
              </div>
              <div className={`p-3 rounded-lg bg-${metric.color}-50`}>
                <metric.icon className="w-6 h-6 text-gray-700" />
              </div>
            </div>
            <div className="mt-4 flex items-center">
              {metric.trend === "up" ? (
                <TrendingUp className="w-4 h-4 text-green-600 mr-1" />
              ) : (
                <TrendingDown className="w-4 h-4 text-red-600 mr-1" />
              )}
              <span
                className={`text-sm font-medium ${
                  metric.trend === "up" ? "text-green-600" : "text-red-600"
                }`}
              >
                {metric.change}
              </span>
              <span className="text-sm text-gray-500 ml-1">vs last period</span>
            </div>
          </div>
        ))}
      </div>

      {/* 🌍 Store Locations Globe */}
      <div className="card p-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Store Locations</h3>
          <select
            value={selectedLocation.id}
            onChange={(e) =>
              setSelectedLocation(
                storeLocations.find((loc) => loc.id === Number(e.target.value))
              )
            }
            className="input-field w-auto"
          >
            {storeLocations.map((loc) => (
              <option key={loc.id} value={loc.id}>
                {loc.name}
              </option>
            ))}
          </select>
        </div>
        <div className="flex justify-center">
          <Globe
            ref={globeEl}
            width={400}
            height={300}
            globeImageUrl="https://unpkg.com/three-globe/example/img/earth-blue-marble.jpg"
            backgroundColor="rgba(0,0,0,0)"
            pointsData={storeLocations}
            pointLat={(d) => d.lat}
            pointLng={(d) => d.lng}
            pointAltitude={(d) => (d.id === selectedLocation.id ? 0.08 : 0.01)}
            pointColor={(d) => (d.id === selectedLocation.id ? "red" : "orange")}
            pointRadius={(d) => (d.id === selectedLocation.id ? 0.25 : 0.12)}
            onPointClick={setSelectedLocation}
            animateIn={true}
          />
        </div>
      </div>

      {/* Category Distribution */}
      <div className="card p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Stock by Category</h3>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={categoryData}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={100}
              paddingAngle={5}
              dataKey="value"
            >
              {categoryData.map((entry, index) => (
                <Cell key={index} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Performance Trend */}
      <div className="card p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Performance Trend</h3>
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={trendData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="day" />
            <YAxis />
            <Tooltip />
            <Area
              type="monotone"
              dataKey="value"
              stroke="#3B82F6"
              fill="#3B82F6"
              fillOpacity={0.3}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default Dashboard;
