import React, { useState } from 'react';
import { 
  FileText, 
  Download, 
  Filter, 
  Calendar, 
  BarChart3, 
  PieChart, 
  TrendingUp,
  Eye,
  Printer,
  Mail,
  RefreshCw,
  Search
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  LineChart, 
  Line, 
  PieChart as RechartsPieChart, 
  Pie, 
  Cell,
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer
} from 'recharts';
import toast from 'react-hot-toast';

const Reports = () => {
  const [selectedReport, setSelectedReport] = useState('sales');
  const [selectedPeriod, setSelectedPeriod] = useState('30d');
  const [selectedRegion, setSelectedRegion] = useState('all');
  const [showPreview, setShowPreview] = useState(false);

  // Mock report data
  const salesData = [
    { month: 'Jan', sales: 4000, orders: 2400, returns: 240 },
    { month: 'Feb', sales: 3000, orders: 1398, returns: 221 },
    { month: 'Mar', sales: 2000, orders: 9800, returns: 229 },
    { month: 'Apr', sales: 2780, orders: 3908, returns: 200 },
    { month: 'May', sales: 1890, orders: 4800, returns: 218 },
    { month: 'Jun', sales: 2390, orders: 3800, returns: 250 },
  ];

  const inventoryData = [
    { category: 'Electronics', stock: 1500, value: 450000, lowStock: 50 },
    { category: 'Clothing', stock: 2200, value: 180000, lowStock: 120 },
    { category: 'Home & Garden', stock: 800, value: 120000, lowStock: 30 },
    { category: 'Sports', stock: 600, value: 90000, lowStock: 25 },
    { category: 'Books', stock: 1200, value: 60000, lowStock: 80 },
  ];

  const performanceData = [
    { metric: 'Order Fulfillment', current: 95, target: 90, trend: 'up' },
    { metric: 'Customer Satisfaction', current: 88, target: 85, trend: 'up' },
    { metric: 'Inventory Turnover', current: 78, target: 80, trend: 'down' },
    { metric: 'Return Rate', current: 2.4, target: 3.0, trend: 'up' },
    { metric: 'Delivery Time', current: 2.1, target: 2.5, trend: 'up' },
  ];

  const reports = [
    {
      id: 'sales',
      name: 'Sales Report',
      description: 'Comprehensive sales analysis and trends',
      icon: TrendingUp,
      color: 'blue',
      lastGenerated: '2024-01-15 10:30 AM'
    },
    {
      id: 'inventory',
      name: 'Inventory Report',
      description: 'Stock levels, turnover, and valuation',
      icon: BarChart3,
      color: 'green',
      lastGenerated: '2024-01-15 09:15 AM'
    },
    {
      id: 'performance',
      name: 'Performance Report',
      description: 'KPIs and operational metrics',
      icon: PieChart,
      color: 'purple',
      lastGenerated: '2024-01-15 08:45 AM'
    },
    {
      id: 'regional',
      name: 'Regional Report',
      description: 'Store-wise performance comparison',
      icon: FileText,
      color: 'orange',
      lastGenerated: '2024-01-14 11:20 AM'
    }
  ];

  const handleGenerateReport = (reportType) => {
    toast.success(`${reportType} report generated successfully!`);
  };

  const handleExportReport = (format, reportType) => {
    toast.success(`${reportType} report exported as ${format}!`);
  };

  const handlePrintReport = (reportType) => {
    toast.success(`${reportType} report sent to printer!`);
  };

  const handleEmailReport = (reportType) => {
    toast.success(`${reportType} report sent via email!`);
  };

  const handleRefresh = () => {
    toast.success('Reports refreshed!');
  };

  const getReportIcon = (icon, color) => {
    const IconComponent = icon;
    return <IconComponent className={`w-6 h-6 text-${color}-600`} />;
  };

  const getTrendIcon = (trend) => {
    return trend === 'up' ? (
      <TrendingUp className="w-4 h-4 text-green-500" />
    ) : (
      <TrendingUp className="w-4 h-4 text-red-500 transform rotate-180" />
    );
  };

  return (
    <div className="p-6">
      <div className="mb-8">
        <div className="flex justify-between items-center mb-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Reports & Analytics</h1>
            <p className="text-gray-600">Generate, view, and export comprehensive business reports</p>
          </div>
          <div className="flex space-x-3">
            <button
              onClick={handleRefresh}
              className="flex items-center px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
            >
              <RefreshCw className="w-4 h-4 mr-2" />
              Refresh
            </button>
            <button
              onClick={() => setShowPreview(true)}
              className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Eye className="w-4 h-4 mr-2" />
              Preview
            </button>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-4 mb-6">
          <div className="flex items-center space-x-2">
            <Calendar className="w-4 h-4 text-gray-500" />
            <select
              value={selectedPeriod}
              onChange={(e) => setSelectedPeriod(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="7d">Last 7 days</option>
              <option value="30d">Last 30 days</option>
              <option value="90d">Last 90 days</option>
              <option value="1y">Last year</option>
            </select>
          </div>
          <div className="flex items-center space-x-2">
            <Filter className="w-4 h-4 text-gray-500" />
            <select
              value={selectedRegion}
              onChange={(e) => setSelectedRegion(e.target.value)}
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

      {/* Report Types */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {reports.map((report) => (
          <div
            key={report.id}
            className={`bg-white rounded-lg border border-gray-200 p-6 cursor-pointer transition-all hover:shadow-lg ${
              selectedReport === report.id ? 'ring-2 ring-blue-500' : ''
            }`}
            onClick={() => setSelectedReport(report.id)}
          >
            <div className="flex items-center justify-between mb-4">
              {getReportIcon(report.icon, report.color)}
              <span className="text-xs text-gray-500">Last: {report.lastGenerated}</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">{report.name}</h3>
            <p className="text-sm text-gray-600 mb-4">{report.description}</p>
            <div className="flex space-x-2">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleGenerateReport(report.name);
                }}
                className="flex-1 px-3 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors"
              >
                Generate
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleExportReport('PDF', report.name);
                }}
                className="px-3 py-2 bg-gray-600 text-white text-sm rounded-lg hover:bg-gray-700 transition-colors"
              >
                <Download className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Report Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Report */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold text-gray-900">
                {reports.find(r => r.id === selectedReport)?.name}
              </h2>
              <div className="flex space-x-2">
                <button
                  onClick={() => handlePrintReport(selectedReport)}
                  className="flex items-center px-3 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
                >
                  <Printer className="w-4 h-4 mr-2" />
                  Print
                </button>
                <button
                  onClick={() => handleEmailReport(selectedReport)}
                  className="flex items-center px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  <Mail className="w-4 h-4 mr-2" />
                  Email
                </button>
              </div>
            </div>

            {/* Sales Report */}
            {selectedReport === 'sales' && (
              <div>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={salesData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="sales" stroke="#8884d8" strokeWidth={2} />
                    <Line type="monotone" dataKey="orders" stroke="#82ca9d" strokeWidth={2} />
                    <Line type="monotone" dataKey="returns" stroke="#ffc658" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
                
                <div className="mt-6 grid grid-cols-3 gap-4">
                  <div className="text-center p-4 bg-blue-50 rounded-lg">
                    <div className="text-2xl font-bold text-blue-600">₹15.9M</div>
                    <div className="text-sm text-gray-600">Total Sales</div>
                  </div>
                  <div className="text-center p-4 bg-green-50 rounded-lg">
                    <div className="text-2xl font-bold text-green-600">25,596</div>
                    <div className="text-sm text-gray-600">Total Orders</div>
                  </div>
                  <div className="text-center p-4 bg-yellow-50 rounded-lg">
                    <div className="text-2xl font-bold text-yellow-600">1,358</div>
                    <div className="text-sm text-gray-600">Returns</div>
                  </div>
                </div>
              </div>
            )}

            {/* Inventory Report */}
            {selectedReport === 'inventory' && (
              <div>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={inventoryData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="category" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="stock" fill="#8884d8" />
                    <Bar dataKey="lowStock" fill="#ffc658" />
                  </BarChart>
                </ResponsiveContainer>
                
                <div className="mt-6 grid grid-cols-3 gap-4">
                  <div className="text-center p-4 bg-green-50 rounded-lg">
                    <div className="text-2xl font-bold text-green-600">6,300</div>
                    <div className="text-sm text-gray-600">Total Stock</div>
                  </div>
                  <div className="text-center p-4 bg-blue-50 rounded-lg">
                    <div className="text-2xl font-bold text-blue-600">₹9.0M</div>
                    <div className="text-sm text-gray-600">Total Value</div>
                  </div>
                  <div className="text-center p-4 bg-red-50 rounded-lg">
                    <div className="text-2xl font-bold text-red-600">305</div>
                    <div className="text-sm text-gray-600">Low Stock Items</div>
                  </div>
                </div>
              </div>
            )}

            {/* Performance Report */}
            {selectedReport === 'performance' && (
              <div>
                <div className="space-y-4">
                  {performanceData.map((item, index) => (
                    <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        {getTrendIcon(item.trend)}
                        <div>
                          <div className="font-medium text-gray-900">{item.metric}</div>
                          <div className="text-sm text-gray-600">Target: {item.target}</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-xl font-bold text-gray-900">{item.current}</div>
                        <div className="text-sm text-gray-600">
                          {item.trend === 'up' ? '+' : '-'}{Math.abs(item.current - item.target)}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="mt-6 grid grid-cols-2 gap-4">
                  <div className="text-center p-4 bg-purple-50 rounded-lg">
                    <div className="text-2xl font-bold text-purple-600">88.3%</div>
                    <div className="text-sm text-gray-600">Avg Performance</div>
                  </div>
                  <div className="text-center p-4 bg-green-50 rounded-lg">
                    <div className="text-2xl font-bold text-green-600">4/5</div>
                    <div className="text-sm text-gray-600">Targets Met</div>
                  </div>
                </div>
              </div>
            )}

            {/* Regional Report */}
            {selectedReport === 'regional' && (
              <div>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={[
                    { region: 'Virar', sales: 4000, performance: 92 },
                    { region: 'Vasai', sales: 3000, performance: 88 },
                    { region: 'Andheri', sales: 5000, performance: 95 },
                    { region: 'Bandra', sales: 3500, performance: 85 },
                    { region: 'Mumbai Central', sales: 4500, performance: 90 },
                  ]}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="region" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="sales" fill="#8884d8" />
                    <Bar dataKey="performance" fill="#82ca9d" />
                  </BarChart>
                </ResponsiveContainer>
                
                <div className="mt-6 grid grid-cols-2 gap-4">
                  <div className="text-center p-4 bg-blue-50 rounded-lg">
                    <div className="text-2xl font-bold text-blue-600">₹20.0M</div>
                    <div className="text-sm text-gray-600">Total Regional Sales</div>
                  </div>
                  <div className="text-center p-4 bg-green-50 rounded-lg">
                    <div className="text-2xl font-bold text-green-600">90%</div>
                    <div className="text-sm text-gray-600">Avg Regional Performance</div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Report Actions */}
        <div className="space-y-6">
          {/* Quick Actions */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
            <div className="space-y-3">
              <button
                onClick={() => handleGenerateReport(selectedReport)}
                className="w-full flex items-center justify-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                <RefreshCw className="w-4 h-4 mr-2" />
                Generate Report
              </button>
              <button
                onClick={() => handleExportReport('PDF', selectedReport)}
                className="w-full flex items-center justify-center px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
              >
                <Download className="w-4 h-4 mr-2" />
                Export PDF
              </button>
              <button
                onClick={() => handleExportReport('Excel', selectedReport)}
                className="w-full flex items-center justify-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
              >
                <Download className="w-4 h-4 mr-2" />
                Export Excel
              </button>
              <button
                onClick={() => handlePrintReport(selectedReport)}
                className="w-full flex items-center justify-center px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
              >
                <Printer className="w-4 h-4 mr-2" />
                Print Report
              </button>
            </div>
          </div>

          {/* Report History */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Reports</h3>
            <div className="space-y-3">
              {[
                { name: 'Sales Report', date: '2024-01-15 10:30 AM', size: '2.3 MB' },
                { name: 'Inventory Report', date: '2024-01-15 09:15 AM', size: '1.8 MB' },
                { name: 'Performance Report', date: '2024-01-15 08:45 AM', size: '1.2 MB' },
                { name: 'Regional Report', date: '2024-01-14 11:20 AM', size: '3.1 MB' },
              ].map((report, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <div className="font-medium text-gray-900">{report.name}</div>
                    <div className="text-sm text-gray-600">{report.date}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-gray-600">{report.size}</div>
                    <button className="text-blue-600 hover:text-blue-800 text-sm">
                      <Download className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Report Settings */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Report Settings</h3>
            <div className="space-y-3">
              <label className="flex items-center">
                <input type="checkbox" defaultChecked className="rounded border-gray-300" />
                <span className="ml-2 text-sm text-gray-700">Auto-generate weekly reports</span>
              </label>
              <label className="flex items-center">
                <input type="checkbox" defaultChecked className="rounded border-gray-300" />
                <span className="ml-2 text-sm text-gray-700">Email reports to team</span>
              </label>
              <label className="flex items-center">
                <input type="checkbox" className="rounded border-gray-300" />
                <span className="ml-2 text-sm text-gray-700">Include charts in exports</span>
              </label>
              <label className="flex items-center">
                <input type="checkbox" defaultChecked className="rounded border-gray-300" />
                <span className="ml-2 text-sm text-gray-700">Save report history</span>
              </label>
            </div>
          </div>
        </div>
      </div>

      {/* Preview Modal */}
      {showPreview && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-4xl w-full mx-4 max-h-96 overflow-y-auto">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold text-gray-900">
                {reports.find(r => r.id === selectedReport)?.name} - Preview
              </h3>
              <button
                onClick={() => setShowPreview(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                ✕
              </button>
            </div>
            <div className="bg-gray-100 p-8 rounded-lg text-center">
              <FileText className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600">Report preview will be displayed here</p>
              <p className="text-sm text-gray-500 mt-2">This is a preview of the generated report</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Reports;
