// version 7.1                                                            !@!#@$%^*&^%$%$####$%%^
import React, { useState, useEffect } from 'react';
import { 
  Search, 
  AlertTriangle, 
  TrendingUp, 
  TrendingDown,
  Package,
  BarChart3,
  Download,
  RefreshCw,
  Eye,
  Clock
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Area,
  AreaChart,
  ComposedChart
} from 'recharts';
import toast from 'react-hot-toast';
import { getInventory, getAlerts } from "../services/api";

const InventoryAssessment = () => {
  const [inventory, setInventory] = useState([]);
  const [filteredInventory, setFilteredInventory] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [timeRange, setTimeRange] = useState('week');
  const [alertCounts, setAlertCounts] = useState({ critical: 0, low: 0, oos: 0, over: 0 });

  // ✅ generate random inventory
  const generateRandomInventory = () => {
    const baseProducts = [
      { product: 'iPhone 14 Pro', sku: 'IPH14P-256-BLK', category: 'Electronics' },
      { product: 'Samsung Galaxy S23', sku: 'SAMS23-128-BLU', category: 'Electronics' },
      { product: 'MacBook Air M2', sku: 'MBA-M2-512-SLV', category: 'Electronics' },
      { product: 'Nike Air Max 270', sku: 'NIKE-AM270-42-BLK', category: 'Clothing' },
      { product: 'Organic Bananas', sku: 'FRUIT-BAN-ORG-1KG', category: 'Food & Beverages' },
      { product: 'AirPods Pro', sku: 'AIRPODS-PRO-2', category: 'Electronics' },
    ];

    const locations = ['Virar Store', 'Vasai Store', 'Andheri Store'];
    const statuses = ['normal', 'low-stock', 'critical', 'out-of-stock', 'overstock'];
    const trends = ['increasing', 'decreasing', 'stable'];

    return baseProducts.map((p, idx) => {
      const maxStock = Math.floor(Math.random() * 100) + 50;
      const currentStock = Math.floor(Math.random() * maxStock);
      return {
        id: idx + 1,
        ...p,
        location: locations[Math.floor(Math.random() * locations.length)],
        currentStock,
        minStock: Math.floor(maxStock * 0.2),
        maxStock,
        status: statuses[Math.floor(Math.random() * statuses.length)],
        lastUpdated: new Date(Date.now() - Math.random() * 3600000).toISOString(),
        trend: trends[Math.floor(Math.random() * trends.length)],
      };
    });
  };

  useEffect(() => {
    async function load() {
      try {
        const inv = await getInventory({ page: 1, page_size: 500 });
        const items = (inv.items || []).map((r, idx) => {
          const quantity = Number(r.quantity ?? 0);
          const reorder = Number(r.reorder_level ?? 0);
          const maxStock = reorder > 0 ? reorder * 2 : Math.max(quantity, 10);
          const status = r.status || (reorder > 0 && quantity <= reorder ? 'low-stock' : 'normal');
          return {
            id: idx + 1,
            product: r.item_name || r.product_name || r.sku || `Item ${idx + 1}`,
            sku: r.sku || '-',
            category: r.category || '-',
            location: r.region || '-',
            currentStock: quantity,
            minStock: reorder || 0,
            maxStock,
            status,
            lastUpdated: r.last_updated || new Date().toISOString(),
            trend: 'stable',
          };
        });
        setInventory(items);
        setFilteredInventory(items);

        const alerts = await getAlerts();
        setAlertCounts({
          critical: (alerts.low_stock || []).filter(x => Number(x.quantity ?? 0) === 0).length,
          low: (alerts.low_stock || []).length,
          oos: (alerts.issues || []).filter(x => String(x.status || '').toLowerCase().includes('out')).length,
          over: 0,
        });
      } catch (e) {
        console.error(e);
        toast.error('Failed to load inventory');
      }
    }
    load();
  }, []);

  useEffect(() => {
    filterInventory();
  }, [searchTerm, selectedLocation, selectedStatus, inventory]);

  const filterInventory = () => {
    let filtered = inventory.filter(item => {
      const matchesSearch =
        item.product.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.sku.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesLocation = selectedLocation === 'all' || item.location === selectedLocation;
      const matchesStatus = selectedStatus === 'all' || item.status === selectedStatus;
      return matchesSearch && matchesLocation && matchesStatus;
    });

    setFilteredInventory(filtered);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'normal': return 'bg-green-100 text-green-800';
      case 'low-stock': return 'bg-yellow-100 text-yellow-800';
      case 'critical': return 'bg-red-100 text-red-800';
      case 'out-of-stock': return 'bg-gray-100 text-gray-800';
      case 'overstock': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getTrendIcon = (trend) => {
    switch (trend) {
      case 'increasing': return <TrendingUp className="w-4 h-4 text-green-600" />;
      case 'decreasing': return <TrendingDown className="w-4 h-4 text-red-600" />;
      default: return <TrendingUp className="w-4 h-4 text-gray-400" />;
    }
  };

  const getStockPercentage = (current, max) => Math.round((current / max) * 100);

  const getStockBarColor = (percentage, status) => {
    if (status === 'out-of-stock') return 'bg-gray-300';
    if (status === 'critical' || status === 'low-stock') return 'bg-red-500';
    if (status === 'overstock') return 'bg-blue-500';
    if (percentage > 80) return 'bg-green-500';
    if (percentage > 50) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  // ✅ random charts
  const days = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
  const consumptionData = days.map(d => ({
    day: d,
    consumed: Math.floor(Math.random() * 80 + 20),
    restocked: Math.floor(Math.random() * 70 + 20),
    waste: Math.floor(Math.random() * 10 + 1),
  }));

  const trendData = Array.from({ length: 6 }, (_, i) => ({
    week: `Week ${i + 1}`,
    stock: Math.floor(Math.random() * 500 + 1000),
    demand: Math.floor(Math.random() * 500 + 1000),
    waste: Math.floor(Math.random() * 50 + 20),
  }));

  const locationData = [
    { location: 'Virar Store', totalStock: Math.floor(Math.random() * 600 + 200), lowStock: Math.floor(Math.random() * 20), outOfStock: Math.floor(Math.random() * 5) },
    { location: 'Vasai Store', totalStock: Math.floor(Math.random() * 600 + 200), lowStock: Math.floor(Math.random() * 20), outOfStock: Math.floor(Math.random() * 5) },
    { location: 'Andheri Store', totalStock: Math.floor(Math.random() * 600 + 200), lowStock: Math.floor(Math.random() * 20), outOfStock: Math.floor(Math.random() * 5) },
  ];

  const handleRefresh = () => {
    const refreshed = generateRandomInventory();
    setInventory(refreshed);
    setFilteredInventory(refreshed);
    toast.success('Inventory data refreshed (randomized)');
  };

  const handleExport = () => {
    toast.success('Inventory report exported successfully');
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Inventory Assessment</h1>
          <p className="text-gray-600">Randomized inventory tracking and analysis</p>
        </div>
        <div className="mt-4 sm:mt-0 flex items-center space-x-3">
          <button onClick={handleRefresh} className="btn-secondary flex items-center space-x-2">
            <RefreshCw className="w-4 h-4" />
            <span>Refresh</span>
          </button>
          <button onClick={handleExport} className="btn-primary flex items-center space-x-2">
            <Download className="w-4 h-4" />
            <span>Export</span>
          </button>
        </div>
      </div>

      {/* Alerts Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { title: 'Critical Stock', count: alertCounts.critical, color: 'red', icon: AlertTriangle },
          { title: 'Low Stock', count: alertCounts.low, color: 'yellow', icon: AlertTriangle },
          { title: 'Out of Stock', count: alertCounts.oos, color: 'gray', icon: Package },
          { title: 'Overstock', count: alertCounts.over, color: 'blue', icon: BarChart3 },
        ].map((alert, index) => (
          <div key={index} className="card p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{alert.title}</p>
                <p className="text-2xl font-bold text-gray-900">{alert.count}</p>
              </div>
              <div className={`p-3 rounded-lg bg-${alert.color}-50`}>
                <alert.icon className={`w-6 h-6 text-${alert.color}-600`} />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="card p-4">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search inventory by product or SKU..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>
          </div>
          <div className="flex gap-2">
            <select value={selectedLocation} onChange={(e) => setSelectedLocation(e.target.value)} className="input-field w-auto">
              <option value="all">All Locations</option>
              <option value="Virar Store">Virar Store</option>
              <option value="Vasai Store">Vasai Store</option>
              <option value="Andheri Store">Andheri Store</option>
            </select>
            <select value={selectedStatus} onChange={(e) => setSelectedStatus(e.target.value)} className="input-field w-auto">
              <option value="all">All Status</option>
              <option value="normal">Normal</option>
              <option value="low-stock">Low Stock</option>
              <option value="critical">Critical</option>
              <option value="out-of-stock">Out of Stock</option>
              <option value="overstock">Overstock</option>
            </select>
            <select value={timeRange} onChange={(e) => setTimeRange(e.target.value)} className="input-field w-auto">
              <option value="week">This Week</option>
              <option value="month">This Month</option>
              <option value="quarter">This Quarter</option>
            </select>
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Consumption Patterns */}
        <div className="card p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Daily Consumption Patterns</h3>
            <BarChart3 className="w-5 h-5 text-gray-400" />
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <ComposedChart data={consumptionData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="consumed" fill="#3B82F6" name="Consumed" />
              <Bar dataKey="restocked" fill="#10B981" name="Restocked" />
              <Bar dataKey="waste" fill="#EF4444" name="Waste" />
            </ComposedChart>
          </ResponsiveContainer>
        </div>

        {/* Stock Trends */}
        <div className="card p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Weekly Stock Trends</h3>
            <TrendingUp className="w-5 h-5 text-gray-400" />
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={trendData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="week" />
              <YAxis />
              <Tooltip />
              <Area type="monotone" dataKey="stock" stroke="#3B82F6" fill="#3B82F6" fillOpacity={0.3} name="Stock Level" />
              <Area type="monotone" dataKey="demand" stroke="#10B981" fill="#10B981" fillOpacity={0.3} name="Demand" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Location Performance */}
      <div className="card p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Location Performance</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={locationData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="location" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="totalStock" fill="#3B82F6" name="Total Stock" />
            <Bar dataKey="lowStock" fill="#F59E0B" name="Low Stock" />
            <Bar dataKey="outOfStock" fill="#EF4444" name="Out of Stock" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Inventory Table */}
      <div className="card">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Inventory Status</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Product</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Location</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Stock Level</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Trend</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Last Updated</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredInventory.map((item) => (
                <tr key={item.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div>
                      <div className="text-sm font-medium text-gray-900">{item.product}</div>
                      <div className="text-sm text-gray-500">{item.sku}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {item.location}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center space-x-3">
                      <div className="flex-1">
                        <div className="text-sm text-gray-900">
                          {item.currentStock} / {item.maxStock}
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2 mt-1">
                          <div
                            className={`h-2 rounded-full ${getStockBarColor(
                              getStockPercentage(item.currentStock, item.maxStock),
                              item.status
                            )}`}
                            style={{ width: `${getStockPercentage(item.currentStock, item.maxStock)}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(item.status)}`}>
                      {item.status.replace('-', ' ')}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center space-x-1">
                      {getTrendIcon(item.trend)}
                      <span className="text-sm text-gray-900 capitalize">{item.trend}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    <div className="flex items-center space-x-1">
                      <Clock className="w-4 h-4" />
                      <span>{new Date(item.lastUpdated).toLocaleTimeString()}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <button className="text-primary-600 hover:text-primary-900">
                      <Eye className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default InventoryAssessment;

