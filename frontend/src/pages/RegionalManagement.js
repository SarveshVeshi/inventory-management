//version 7.1                                                                         !@##$%^&*((&^%$#@#%%%^^))
import React, { useState, useEffect } from 'react';
import { 
  MapPin, 
  Users, 
  Clock, 
  TrendingUp, 
  AlertTriangle,
  Package,
  DollarSign,
  BarChart3,
  Download,
  Eye,
  Phone,
  Mail,
  Navigation
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  Area,
  AreaChart,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar
} from 'recharts';
import toast from 'react-hot-toast';
import { getRegions } from "../services/api";

const RegionalManagement = () => {
  const [selectedRegion, setSelectedRegion] = useState('Virar');
  const [darkstores, setDarkstores] = useState([]);
  const [selectedStore, setSelectedStore] = useState(null);
  const [viewMode, setViewMode] = useState('overview'); // overview, details, compare

  // Mock fallback data
  const mockDarkstores = {
    'Virar': [
      {
        id: 1,
        name: 'Virar Central Darkstore',
        address: 'Shop No. 15, Virar Central Mall, Virar East, Mumbai - 401305',
        capacity: 5000,
        currentStock: 3200,
        staffCount: 12,
        operationalHours: '6:00 AM - 10:00 PM',
        performanceScore: 85,
        phone: '+91 98765 43210',
        email: 'virar@darkstore.com',
        manager: 'Rajesh Kumar',
        outOfStockItems: 8,
        lowStockItems: 15,
        monthlySales: 125000,
        monthlyDemand: 110000,
        wasteLevel: 5.2,
        categories: ['Electronics', 'Clothing', 'Food & Beverages', 'Home & Garden'],
        status: 'operational'
      },
      {
        id: 2,
        name: 'Virar Express Darkstore',
        address: 'Ground Floor, Virar Station Road, Virar West, Mumbai - 401303',
        capacity: 3000,
        currentStock: 2100,
        staffCount: 8,
        operationalHours: '7:00 AM - 9:00 PM',
        performanceScore: 78,
        phone: '+91 98765 43211',
        email: 'virar-express@darkstore.com',
        manager: 'Priya Sharma',
        outOfStockItems: 12,
        lowStockItems: 22,
        monthlySales: 89000,
        monthlyDemand: 95000,
        wasteLevel: 7.8,
        categories: ['Electronics', 'Clothing', 'Food & Beverages'],
        status: 'operational'
      }
    ],
    'Vasai': [
      {
        id: 3,
        name: 'Vasai Mega Darkstore',
        address: 'Unit 25, Vasai Industrial Estate, Vasai East, Mumbai - 401208',
        capacity: 8000,
        currentStock: 5800,
        staffCount: 18,
        operationalHours: '5:00 AM - 11:00 PM',
        performanceScore: 92,
        phone: '+91 98765 43212',
        email: 'vasai@darkstore.com',
        manager: 'Amit Patel',
        outOfStockItems: 3,
        lowStockItems: 8,
        monthlySales: 185000,
        monthlyDemand: 175000,
        wasteLevel: 3.5,
        categories: ['Electronics', 'Clothing', 'Food & Beverages', 'Home & Garden', 'Sports'],
        status: 'operational'
      }
    ],
    'Andheri': [
      {
        id: 4,
        name: 'Andheri Premium Darkstore',
        address: 'Shop 45, Andheri West Metro Station, Andheri West, Mumbai - 400058',
        capacity: 6000,
        currentStock: 4200,
        staffCount: 15,
        operationalHours: '6:00 AM - 10:00 PM',
        performanceScore: 88,
        phone: '+91 98765 43213',
        email: 'andheri@darkstore.com',
        manager: 'Sneha Desai',
        outOfStockItems: 6,
        lowStockItems: 12,
        monthlySales: 145000,
        monthlyDemand: 135000,
        wasteLevel: 4.2,
        categories: ['Electronics', 'Clothing', 'Food & Beverages', 'Beauty & Personal Care'],
        status: 'operational'
      },
      {
        id: 5,
        name: 'Andheri Express Darkstore',
        address: 'Ground Floor, Andheri Station Complex, Andheri East, Mumbai - 400069',
        capacity: 4000,
        currentStock: 2800,
        staffCount: 10,
        operationalHours: '7:00 AM - 9:00 PM',
        performanceScore: 82,
        phone: '+91 98765 43214',
        email: 'andheri-express@darkstore.com',
        manager: 'Vikram Singh',
        outOfStockItems: 9,
        lowStockItems: 18,
        monthlySales: 98000,
        monthlyDemand: 105000,
        wasteLevel: 6.1,
        categories: ['Electronics', 'Clothing', 'Food & Beverages'],
        status: 'operational'
      }
    ]
  };

  useEffect(() => {
    async function load() {
      try {
        const res = await getRegions();
        const regions = (res.regions || []);
        // Group by region name
        const grouped = regions.reduce((acc, r, idx) => {
          const regionName = r.region || "Unknown";
          if (!acc[regionName]) acc[regionName] = [];
          acc[regionName].push({
            id: idx + 1,
            name: `${regionName} Darkstore ${acc[regionName].length + 1}`,
            address: `${regionName} Hub`,
            capacity: Math.max(1000, Math.round(r.items * 2)),
            currentStock: r.items || 0,
            staffCount: Math.max(5, Math.round((r.items || 0) / 50)),
            operationalHours: '6:00 AM - 10:00 PM',
            performanceScore: Math.min(99, Math.max(60, Math.round((r.estimated_revenue || 0) / 1000) % 100)),
            phone: '+91 90000 00000',
            email: `${regionName.toLowerCase()}@darkstore.com`,
            manager: 'Auto Assigned',
            outOfStockItems: Math.max(0, Math.round((r.items || 0) * 0.02)),
            lowStockItems: Math.max(0, Math.round((r.items || 0) * 0.05)),
            monthlySales: Math.round((r.estimated_revenue || 0)),
            monthlyDemand: Math.round((r.estimated_revenue || 0) * 1.05),
            wasteLevel: 5,
            categories: ['Electronics', 'Clothing', 'Food & Beverages'],
            status: 'operational'
          });
          return acc;
        }, {});

        setDarkstores(grouped[selectedRegion] || mockDarkstores[selectedRegion] || []);
        setSelectedStore(null);
      } catch (e) {
        console.error(e);
        // fallback
        setDarkstores(mockDarkstores[selectedRegion] || []);
        setSelectedStore(null);
      }
    }
    load();
  }, [selectedRegion]);

  const handleStoreSelect = (store) => {
    setSelectedStore(store);
    setViewMode('details');
  };

  const handleExport = () => {
    toast.success('Regional report exported successfully');
  };

  // Chart data for selected store
  const getStoreChartData = (store) => {
    if (!store) return {};

    return {
      performanceData: [
        { metric: 'Stock Utilization', value: Math.round((store.currentStock / store.capacity) * 100) },
        { metric: 'Sales Performance', value: Math.round((store.monthlySales / store.monthlyDemand) * 100) },
        { metric: 'Staff Efficiency', value: Math.round(store.performanceScore) },
        { metric: 'Waste Management', value: Math.round(100 - store.wasteLevel) },
        { metric: 'Inventory Accuracy', value: 92 },
        { metric: 'Customer Satisfaction', value: 88 },
      ],
      monthlyTrends: [
        { month: 'Jan', sales: 110000, demand: 105000, stock: 3500 },
        { month: 'Feb', sales: 115000, demand: 110000, stock: 3800 },
        { month: 'Mar', sales: 120000, demand: 115000, stock: 4000 },
        { month: 'Apr', sales: 125000, demand: 120000, stock: 4200 },
        { month: 'May', sales: 130000, demand: 125000, stock: 4500 },
        { month: 'Jun', sales: 125000, demand: 110000, stock: 3200 },
      ],
      categoryDistribution: [
        { name: 'Electronics', value: 35, color: '#3B82F6' },
        { name: 'Clothing', value: 25, color: '#10B981' },
        { name: 'Food & Beverages', value: 20, color: '#F59E0B' },
        { name: 'Home & Garden', value: 15, color: '#EF4444' },
        { name: 'Others', value: 5, color: '#8B5CF6' },
      ]
    };
  };

  const getPerformanceColor = (score) => {
    if (score >= 90) return 'text-success-600';
    if (score >= 80) return 'text-warning-600';
    return 'text-danger-600';
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'operational': return 'bg-success-100 text-success-800';
      case 'maintenance': return 'bg-warning-100 text-warning-800';
      case 'closed': return 'bg-danger-100 text-danger-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Regional Management</h1>
          <p className="text-gray-600">Manage and analyze darkstore performance by region</p>
        </div>
        <div className="mt-4 sm:mt-0 flex items-center space-x-3">
          <select
            value={selectedRegion}
            onChange={(e) => setSelectedRegion(e.target.value)}
            className="input-field w-auto"
          >
            <option value="Virar">Virar</option>
            <option value="Vasai">Vasai</option>
            <option value="Andheri">Andheri</option>
          </select>
          <button
            onClick={handleExport}
            className="btn-primary flex items-center space-x-2"
          >
            <Download className="w-4 h-4" />
            <span>Export Report</span>
          </button>
        </div>
      </div>

      {/* Region Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { title: 'Total Stores', value: darkstores.length, icon: MapPin, color: 'primary' },
          { title: 'Total Staff', value: darkstores.reduce((sum, store) => sum + store.staffCount, 0), icon: Users, color: 'success' },
          { title: 'Total Capacity', value: `${(darkstores.reduce((sum, store) => sum + store.capacity, 0) / 1000).toFixed(1)}K`, icon: Package, color: 'warning' },
          { title: 'Avg Performance', value: `${Math.round(darkstores.reduce((sum, store) => sum + store.performanceScore, 0) / darkstores.length)}%`, icon: TrendingUp, color: 'danger' },
        ].map((metric, index) => (
          <div key={index} className="metric-card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{metric.title}</p>
                <p className="text-2xl font-bold text-gray-900">{metric.value}</p>
              </div>
              <div className={`p-3 rounded-lg bg-${metric.color}-50`}>
                <metric.icon className={`w-6 h-6 text-${metric.color}-600`} />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* View Mode Toggle */}
      <div className="flex space-x-2">
        <button
          onClick={() => setViewMode('overview')}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            viewMode === 'overview' 
              ? 'bg-primary-600 text-white' 
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          Overview
        </button>
        <button
          onClick={() => setViewMode('details')}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            viewMode === 'details' 
              ? 'bg-primary-600 text-white' 
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          Store Details
        </button>
        <button
          onClick={() => setViewMode('compare')}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            viewMode === 'compare' 
              ? 'bg-primary-600 text-white' 
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          Compare Stores
        </button>
      </div>

      {/* Content based on view mode */}
      {viewMode === 'overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Regional Performance Chart */}
          <div className="card p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-6">Regional Performance Overview</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={darkstores}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="performanceScore" fill="#3B82F6" name="Performance Score" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Store Distribution */}
          <div className="card p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-6">Store Distribution</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={darkstores.map(store => ({ name: store.name, value: store.capacity }))}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {darkstores.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6'][index % 5]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {viewMode === 'details' && (
        <div className="space-y-6">
          {/* Store Selection */}
          <div className="card p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Select a Store</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {darkstores.map((store) => (
                <div
                  key={store.id}
                  onClick={() => handleStoreSelect(store)}
                  className={`card p-4 cursor-pointer transition-all hover:shadow-md ${
                    selectedStore?.id === store.id ? 'ring-2 ring-primary-500' : ''
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-semibold text-gray-900">{store.name}</h4>
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(store.status)}`}>
                      {store.status}
                    </span>
                  </div>
                  <div className="space-y-2 text-sm text-gray-600">
                    <div className="flex items-center space-x-2">
                      <MapPin className="w-4 h-4" />
                      <span>{store.address.split(',')[0]}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Users className="w-4 h-4" />
                      <span>{store.staffCount} staff</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <TrendingUp className="w-4 h-4" />
                      <span className={getPerformanceColor(store.performanceScore)}>
                        {store.performanceScore}% performance
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Selected Store Details */}
          {selectedStore && (
            <div className="space-y-6">
              {/* Store Information */}
              <div className="card p-6">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">{selectedStore.name}</h3>
                    <p className="text-gray-600">{selectedStore.address}</p>
                  </div>
                  <div className="mt-4 lg:mt-0 flex items-center space-x-4">
                    <div className="text-center">
                      <p className="text-2xl font-bold text-gray-900">{selectedStore.performanceScore}%</p>
                      <p className="text-sm text-gray-600">Performance Score</p>
                    </div>
                    <div className="text-center">
                      <p className="text-2xl font-bold text-gray-900">{selectedStore.staffCount}</p>
                      <p className="text-sm text-gray-600">Staff Members</p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="text-center p-4 bg-gray-50 rounded-lg">
                    <p className="text-sm text-gray-600">Capacity</p>
                    <p className="text-lg font-semibold text-gray-900">{selectedStore.capacity.toLocaleString()}</p>
                  </div>
                  <div className="text-center p-4 bg-gray-50 rounded-lg">
                    <p className="text-sm text-gray-600">Current Stock</p>
                    <p className="text-lg font-semibold text-gray-900">{selectedStore.currentStock.toLocaleString()}</p>
                  </div>
                  <div className="text-center p-4 bg-gray-50 rounded-lg">
                    <p className="text-sm text-gray-600">Monthly Sales</p>
                    <p className="text-lg font-semibold text-gray-900">₹{selectedStore.monthlySales.toLocaleString()}</p>
                  </div>
                  <div className="text-center p-4 bg-gray-50 rounded-lg">
                    <p className="text-sm text-gray-600">Waste Level</p>
                    <p className="text-lg font-semibold text-gray-900">{selectedStore.wasteLevel}%</p>
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">Contact Information</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center space-x-2">
                        <Phone className="w-4 h-4 text-gray-400" />
                        <span>{selectedStore.phone}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Mail className="w-4 h-4 text-gray-400" />
                        <span>{selectedStore.email}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Users className="w-4 h-4 text-gray-400" />
                        <span>Manager: {selectedStore.manager}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Clock className="w-4 h-4 text-gray-400" />
                        <span>{selectedStore.operationalHours}</span>
                      </div>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">Categories</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedStore.categories.map((category, index) => (
                        <span key={index} className="px-3 py-1 bg-primary-100 text-primary-800 rounded-full text-sm">
                          {category}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Store Analytics */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Performance Radar Chart */}
                <div className="card p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-6">Performance Metrics</h3>
                  <ResponsiveContainer width="100%" height={300}>
                    <RadarChart data={getStoreChartData(selectedStore).performanceData}>
                      <PolarGrid />
                      <PolarAngleAxis dataKey="metric" />
                      <PolarRadiusAxis />
                      <Radar
                        name="Performance"
                        dataKey="value"
                        stroke="#3B82F6"
                        fill="#3B82F6"
                        fillOpacity={0.3}
                      />
                    </RadarChart>
                  </ResponsiveContainer>
                </div>

                {/* Monthly Trends */}
                <div className="card p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-6">Monthly Trends</h3>
                  <ResponsiveContainer width="100%" height={300}>
                    <AreaChart data={getStoreChartData(selectedStore).monthlyTrends}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip />
                      <Area 
                        type="monotone" 
                        dataKey="sales" 
                        stroke="#3B82F6" 
                        fill="#3B82F6" 
                        fillOpacity={0.3}
                        name="Sales"
                      />
                      <Area 
                        type="monotone" 
                        dataKey="demand" 
                        stroke="#10B981" 
                        fill="#10B981" 
                        fillOpacity={0.3}
                        name="Demand"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Alerts and Issues */}
              <div className="card p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-6">Alerts & Issues</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="p-4 bg-danger-50 rounded-lg">
                    <div className="flex items-center space-x-2 mb-2">
                      <AlertTriangle className="w-5 h-5 text-danger-600" />
                      <span className="font-semibold text-danger-800">Out of Stock</span>
                    </div>
                    <p className="text-2xl font-bold text-danger-900">{selectedStore.outOfStockItems}</p>
                    <p className="text-sm text-danger-700">items need restocking</p>
                  </div>
                  <div className="p-4 bg-warning-50 rounded-lg">
                    <div className="flex items-center space-x-2 mb-2">
                      <AlertTriangle className="w-5 h-5 text-warning-600" />
                      <span className="font-semibold text-warning-800">Low Stock</span>
                    </div>
                    <p className="text-2xl font-bold text-warning-900">{selectedStore.lowStockItems}</p>
                    <p className="text-sm text-warning-700">items running low</p>
                  </div>
                  <div className="p-4 bg-success-50 rounded-lg">
                    <div className="flex items-center space-x-2 mb-2">
                      <TrendingUp className="w-5 h-5 text-success-600" />
                      <span className="font-semibold text-success-800">Performance</span>
                    </div>
                    <p className="text-2xl font-bold text-success-900">{selectedStore.performanceScore}%</p>
                    <p className="text-sm text-success-700">above target</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {viewMode === 'compare' && (
        <div className="card p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">Store Comparison</h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Store
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Performance
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Staff
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Capacity
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Sales
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Waste
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {darkstores.map((store) => (
                  <tr key={store.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div>
                        <div className="text-sm font-medium text-gray-900">{store.name}</div>
                        <div className="text-sm text-gray-500">{store.manager}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="w-16 bg-gray-200 rounded-full h-2 mr-2">
                          <div 
                            className={`h-2 rounded-full ${
                              store.performanceScore >= 90 ? 'bg-success-500' :
                              store.performanceScore >= 80 ? 'bg-warning-500' : 'bg-danger-500'
                            }`}
                            style={{ width: `${store.performanceScore}%` }}
                          />
                        </div>
                        <span className="text-sm text-gray-900">{store.performanceScore}%</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {store.staffCount}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {store.capacity.toLocaleString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      ₹{store.monthlySales.toLocaleString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {store.wasteLevel}%
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default RegionalManagement;
