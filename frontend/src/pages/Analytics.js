import React, { useEffect, useState } from 'react';
import { 
  BarChart, 
  Bar, 
  LineChart, 
  Line, 
  PieChart, 
  Pie, 
  Cell, 
  AreaChart, 
  Area,
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar
} from 'recharts';
import { 
  TrendingUp, 
  TrendingDown, 
  Calendar, 
  Filter, 
  Download,
  Eye,
  BarChart3,
  PieChart as PieChartIcon,
  Activity
} from 'lucide-react';
import toast from 'react-hot-toast';
import { getAnalytics, getRegions } from "../services/api";

const Analytics = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('month');
  const [selectedRegion, setSelectedRegion] = useState('all');
  const [selectedChart, setSelectedChart] = useState('sales');
  const [categoryData, setCategoryData] = useState([]);
  const [timeseries, setTimeseries] = useState([]);
  const [regionalData, setRegionalData] = useState([]);

  const performanceData = [
    { metric: 'Sales Growth', current: 85, target: 90 },
    { metric: 'Customer Satisfaction', current: 92, target: 88 },
    { metric: 'Inventory Turnover', current: 78, target: 85 },
    { metric: 'Order Fulfillment', current: 95, target: 92 },
    { metric: 'Return Rate', current: 88, target: 85 },
    { metric: 'Profit Margin', current: 82, target: 80 },
  ];

  useEffect(() => {
    async function load() {
      try {
        const a = await getAnalytics(selectedPeriod);
        const catMix = (a.category_mix || []).map((c, i) => ({
          name: c.category,
          value: c.quantity,
          color: ["#3B82F6", "#10B981", "#F59E0B", "#EF4444", "#8B5CF6"][i % 5],
        }));
        setCategoryData(catMix);
        setTimeseries((a.timeseries || []).map(t => ({ period: t.date, quantity: t.quantity })));

        const r = await getRegions();
        const reg = (r.regions || []).map(x => ({ region: x.region || 'Unknown', sales: Math.round(Number(x.estimated_revenue || 0)), growth: 0, stores: Number(x.locations || 1) }));
        setRegionalData(reg);
      } catch (e) {
        console.error(e);
        toast.error('Failed to load analytics');
      }
    }
    load();
  }, [selectedPeriod]);

  const handleExport = (type) => {
    toast.success(`${type} report exported successfully!`);
  };

  const handlePeriodChange = (period) => {
    setSelectedPeriod(period);
    toast.success(`Period changed to ${period}`);
  };

  const handleRegionChange = (region) => {
    setSelectedRegion(region);
    toast.success(`Region changed to ${region}`);
  };

  const getGrowthIcon = (value) => {
    return value > 0 ? (
      <TrendingUp className="w-4 h-4 text-green-500" />
    ) : (
      <TrendingDown className="w-4 h-4 text-red-500" />
    );
  };

  return (
    <div className="p-6">
      <div className="mb-8">
        <div className="flex justify-between items-center mb-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Analytics Dashboard</h1>
            <p className="text-gray-600">Comprehensive insights into your darkstore performance</p>
          </div>
          <div className="flex space-x-3">
            <button
              onClick={() => handleExport('PDF')}
              className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Download className="w-4 h-4 mr-2" />
              Export PDF
            </button>
            <button
              onClick={() => handleExport('Excel')}
              className="flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
            >
              <Download className="w-4 h-4 mr-2" />
              Export Excel
            </button>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-4 mb-6">
          <div className="flex items-center space-x-2">
            <Calendar className="w-4 h-4 text-gray-500" />
            <select
              value={selectedPeriod}
              onChange={(e) => handlePeriodChange(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="day">By Day</option>
              <option value="month">By Month</option>
              <option value="quarter">By Quarter</option>
              <option value="year">By Year</option>
            </select>
          </div>
          <div className="flex items-center space-x-2">
            <Filter className="w-4 h-4 text-gray-500" />
            <select
              value={selectedRegion}
              onChange={(e) => handleRegionChange(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">All Regions</option>
              <option value="virar">Virar</option>
              <option value="vasai">Vasai</option>
              <option value="andheri">Andheri</option>
              <option value="bandra">Bandra</option>
            </select>
          </div>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Sales</p>
              <p className="text-2xl font-bold text-gray-900">₹2.4M</p>
              <div className="flex items-center mt-2">
                {getGrowthIcon(12)}
                <span className="text-sm text-green-600 ml-1">+12%</span>
                <span className="text-sm text-gray-500 ml-1">vs last month</span>
              </div>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Orders</p>
              <p className="text-2xl font-bold text-gray-900">1,234</p>
              <div className="flex items-center mt-2">
                {getGrowthIcon(8)}
                <span className="text-sm text-green-600 ml-1">+8%</span>
                <span className="text-sm text-gray-500 ml-1">vs last month</span>
              </div>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <BarChart3 className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Avg Order Value</p>
              <p className="text-2xl font-bold text-gray-900">₹1,945</p>
              <div className="flex items-center mt-2">
                {getGrowthIcon(-3)}
                <span className="text-sm text-red-600 ml-1">-3%</span>
                <span className="text-sm text-gray-500 ml-1">vs last month</span>
              </div>
            </div>
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <PieChartIcon className="w-6 h-6 text-purple-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Return Rate</p>
              <p className="text-2xl font-bold text-gray-900">2.4%</p>
              <div className="flex items-center mt-2">
                {getGrowthIcon(-15)}
                <span className="text-sm text-green-600 ml-1">-15%</span>
                <span className="text-sm text-gray-500 ml-1">vs last month</span>
              </div>
            </div>
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
              <Activity className="w-6 h-6 text-orange-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Chart Navigation */}
      <div className="flex space-x-2 mb-6">
        <button
          onClick={() => setSelectedChart('sales')}
          className={`px-4 py-2 rounded-lg transition-colors ${
            selectedChart === 'sales' 
              ? 'bg-blue-600 text-white' 
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          Sales Analytics
        </button>
        <button
          onClick={() => setSelectedChart('category')}
          className={`px-4 py-2 rounded-lg transition-colors ${
            selectedChart === 'category' 
              ? 'bg-blue-600 text-white' 
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          Category Analysis
        </button>
        <button
          onClick={() => setSelectedChart('performance')}
          className={`px-4 py-2 rounded-lg transition-colors ${
            selectedChart === 'performance' 
              ? 'bg-blue-600 text-white' 
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          Performance Metrics
        </button>
        <button
          onClick={() => setSelectedChart('regional')}
          className={`px-4 py-2 rounded-lg transition-colors ${
            selectedChart === 'regional' 
              ? 'bg-blue-600 text-white' 
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          Regional Analysis
        </button>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Sales Trend Chart */}
        {selectedChart === 'sales' && (
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Sales Trend</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={timeseries}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="period" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="quantity" stroke="#3B82F6" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        )}

        {/* Category Distribution */}
        {selectedChart === 'category' && (
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Category Distribution</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        )}

        {/* Performance Radar Chart */}
        {selectedChart === 'performance' && (
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Performance Metrics</h3>
            <ResponsiveContainer width="100%" height={300}>
              <RadarChart data={performanceData}>
                <PolarGrid />
                <PolarAngleAxis dataKey="metric" />
                <PolarRadiusAxis angle={30} domain={[0, 100]} />
                <Radar name="Current" dataKey="current" stroke="#8884d8" fill="#8884d8" fillOpacity={0.6} />
                <Radar name="Target" dataKey="target" stroke="#82ca9d" fill="#82ca9d" fillOpacity={0.6} />
                <Legend />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        )}

        {/* Regional Performance */}
        {selectedChart === 'regional' && (
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Regional Performance</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={regionalData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="region" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="sales" fill="#8884d8" />
                <Bar dataKey="growth" fill="#82ca9d" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}

        {/* Regional Data Table */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Regional Breakdown</h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-2 text-left text-sm font-medium text-gray-500">Region</th>
                  <th className="px-4 py-2 text-left text-sm font-medium text-gray-500">Sales</th>
                  <th className="px-4 py-2 text-left text-sm font-medium text-gray-500">Growth</th>
                  <th className="px-4 py-2 text-left text-sm font-medium text-gray-500">Stores</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {regionalData.map((region, index) => (
                  <tr key={index}>
                    <td className="px-4 py-2 text-sm font-medium text-gray-900">{region.region}</td>
                    <td className="px-4 py-2 text-sm text-gray-900">₹{region.sales.toLocaleString()}</td>
                    <td className="px-4 py-2 text-sm">
                      <span className={`${region.growth > 0 ? 'text-green-600' : 'text-red-600'}`}>
                        {region.growth > 0 ? '+' : ''}{region.growth}%
                      </span>
                    </td>
                    <td className="px-4 py-2 text-sm text-gray-900">{region.stores}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Additional Insights */}
      <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Top Performing Products</h3>
          <div className="space-y-3">
            {[
              { name: 'Smartphone X', sales: 1250, growth: 15 },
              { name: 'Laptop Pro', sales: 890, growth: 8 },
              { name: 'Wireless Earbuds', sales: 650, growth: 22 },
              { name: 'Gaming Console', sales: 420, growth: 5 },
            ].map((product, index) => (
              <div key={index} className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-900">{product.name}</p>
                  <p className="text-xs text-gray-500">{product.sales} units sold</p>
                </div>
                <div className="flex items-center">
                  {getGrowthIcon(product.growth)}
                  <span className="text-sm text-green-600 ml-1">+{product.growth}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Inventory Alerts</h3>
          <div className="space-y-3">
            {[
              { product: 'Product A', status: 'Low Stock', level: 15, threshold: 20 },
              { product: 'Product B', status: 'Out of Stock', level: 0, threshold: 10 },
              { product: 'Product C', status: 'Overstock', level: 150, threshold: 100 },
            ].map((alert, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-red-50 rounded-lg">
                <div>
                  <p className="text-sm font-medium text-gray-900">{alert.product}</p>
                  <p className="text-xs text-red-600">{alert.status}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-900">{alert.level} units</p>
                  <p className="text-xs text-gray-500">Threshold: {alert.threshold}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
          <div className="space-y-3">
            <button className="w-full flex items-center justify-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
              <Eye className="w-4 h-4 mr-2" />
              View Detailed Report
            </button>
            <button className="w-full flex items-center justify-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
              <Download className="w-4 h-4 mr-2" />
              Export Data
            </button>
            <button className="w-full flex items-center justify-center px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors">
              <BarChart3 className="w-4 h-4 mr-2" />
              Generate Insights
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
