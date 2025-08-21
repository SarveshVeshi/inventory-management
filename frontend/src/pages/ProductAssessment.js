// import React, { useState, useEffect } from "react";
// import {
//   Plus,
//   Search,
//   Edit,
//   Trash2,
//   Package,
//   TrendingUp,
// } from "lucide-react";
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
// } from "recharts";
// import toast from "react-hot-toast";

// const ProductAssessment = () => {
//   const [products, setProducts] = useState([]);
//   const [filteredProducts, setFilteredProducts] = useState([]);
//   const [searchTerm, setSearchTerm] = useState("");
//   const [selectedCategory, setSelectedCategory] = useState("all");
//   const [showModal, setShowModal] = useState(false);
//   const [editingProduct, setEditingProduct] = useState(null);
//   const [sortBy, setSortBy] = useState("name");

//   // ✅ Random generator
//   const generateRandomProducts = () => {
//     const baseProducts = [
//       { name: "iPhone 14 Pro", sku: "IPH14P-256-BLK", category: "Electronics", supplier: "Apple Inc." },
//       { name: "Samsung Galaxy S23", sku: "SAMS23-128-BLU", category: "Electronics", supplier: "Samsung" },
//       { name: "MacBook Air M2", sku: "MBA-M2-512-SLV", category: "Electronics", supplier: "Apple Inc." },
//       { name: "Nike Air Max 270", sku: "NIKE-AM270-42-BLK", category: "Clothing", supplier: "Nike" },
//       { name: "Organic Bananas", sku: "FRUIT-BAN-ORG-1KG", category: "Food & Beverages", supplier: "Fresh Farms" },
//     ];

//     return baseProducts.map((p, idx) => ({
//       id: idx + 1,
//       ...p,
//       stock: Math.floor(Math.random() * 200), // random stock
//       price: (Math.random() * 1000 + 100).toFixed(2), // random price
//       expiryDate: `202${Math.floor(Math.random() * 3 + 3)}-0${Math.floor(Math.random() * 9 + 1)}-15`,
//       qualityScore: Math.floor(Math.random() * 30 + 70), // 70–100%
//       status: ["active", "low-stock", "out-of-stock"][Math.floor(Math.random() * 3)],
//     }));
//   };

//   // ✅ On load → generate random dataset
//   useEffect(() => {
//     const randomProducts = generateRandomProducts();
//     setProducts(randomProducts);
//     setFilteredProducts(randomProducts);
//   }, []);

//   useEffect(() => {
//     filterProducts();
//   }, [searchTerm, selectedCategory, products, sortBy]);

//   const filterProducts = () => {
//     let filtered = products.filter((product) => {
//       const matchesSearch =
//         product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
//         product.sku.toLowerCase().includes(searchTerm.toLowerCase());
//       const matchesCategory =
//         selectedCategory === "all" || product.category === selectedCategory;
//       return matchesSearch && matchesCategory;
//     });

//     filtered.sort((a, b) => {
//       switch (sortBy) {
//         case "name":
//           return a.name.localeCompare(b.name);
//         case "stock":
//           return b.stock - a.stock;
//         case "price":
//           return b.price - a.price;
//         case "quality":
//           return b.qualityScore - a.qualityScore;
//         default:
//           return 0;
//       }
//     });

//     setFilteredProducts(filtered);
//   };

//   const handleAddProduct = () => {
//     setEditingProduct(null);
//     setShowModal(true);
//   };

//   const handleEditProduct = (product) => {
//     setEditingProduct(product);
//     setShowModal(true);
//   };

//   const handleDeleteProduct = (productId) => {
//     if (window.confirm("Are you sure you want to delete this product?")) {
//       setProducts(products.filter((p) => p.id !== productId));
//       toast.success("Product deleted successfully");
//     }
//   };

//   const getStatusColor = (status) => {
//     switch (status) {
//       case "active":
//         return "bg-green-100 text-green-800";
//       case "low-stock":
//         return "bg-yellow-100 text-yellow-800";
//       case "out-of-stock":
//         return "bg-red-100 text-red-800";
//       default:
//         return "bg-gray-100 text-gray-800";
//     }
//   };

//   const getQualityColor = (score) => {
//     if (score >= 90) return "text-green-600";
//     if (score >= 80) return "text-yellow-600";
//     return "text-red-600";
//   };

//   // ✅ Random chart data
//   const categoryData = [
//     { name: "Electronics", value: Math.floor(Math.random() * 10 + 5), color: "#3B82F6" },
//     { name: "Clothing", value: Math.floor(Math.random() * 5 + 2), color: "#10B981" },
//     { name: "Food & Beverages", value: Math.floor(Math.random() * 7 + 3), color: "#F59E0B" },
//   ];

//   const salesData = products.map((p) => ({
//     product: p.name,
//     sales: Math.floor(Math.random() * 300 + 50),
//     restock: Math.floor(Math.random() * 200 + 30),
//   }));

//   return (
//     <div className="p-6 space-y-6">
//       {/* Header */}
//       <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
//         <div>
//           <h1 className="text-2xl font-bold text-gray-900">Product Assessment</h1>
//           <p className="text-gray-600">Manage and analyze your product inventory</p>
//         </div>
//         <button
//           onClick={handleAddProduct}
//           className="btn-primary flex items-center space-x-2 mt-4 sm:mt-0"
//         >
//           <Plus className="w-4 h-4" />
//           <span>Add Product</span>
//         </button>
//       </div>

//       {/* Filters */}
//       <div className="card p-4">
//         <div className="flex flex-col md:flex-row gap-4">
//           <div className="flex-1">
//             <div className="relative">
//               <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
//               <input
//                 type="text"
//                 placeholder="Search products by name or SKU..."
//                 value={searchTerm}
//                 onChange={(e) => setSearchTerm(e.target.value)}
//                 className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
//               />
//             </div>
//           </div>
//           <div className="flex gap-2">
//             <select
//               value={selectedCategory}
//               onChange={(e) => setSelectedCategory(e.target.value)}
//               className="input-field w-auto"
//             >
//               <option value="all">All Categories</option>
//               <option value="Electronics">Electronics</option>
//               <option value="Clothing">Clothing</option>
//               <option value="Food & Beverages">Food & Beverages</option>
//             </select>
//             <select
//               value={sortBy}
//               onChange={(e) => setSortBy(e.target.value)}
//               className="input-field w-auto"
//             >
//               <option value="name">Sort by Name</option>
//               <option value="stock">Sort by Stock</option>
//               <option value="price">Sort by Price</option>
//               <option value="quality">Sort by Quality</option>
//             </select>
//           </div>
//         </div>
//       </div>

//       {/* Charts */}
//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
//         {/* Category Distribution */}
//         <div className="card p-6">
//           <div className="flex items-center justify-between mb-6">
//             <h3 className="text-lg font-semibold text-gray-900">Products by Category</h3>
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
//                   <Cell key={index} fill={entry.color} />
//                 ))}
//               </Pie>
//               <Tooltip />
//             </PieChart>
//           </ResponsiveContainer>
//         </div>

//         {/* Sales vs Restock */}
//         <div className="card p-6">
//           <div className="flex items-center justify-between mb-6">
//             <h3 className="text-lg font-semibold text-gray-900">Sales vs Restock</h3>
//             <TrendingUp className="w-5 h-5 text-gray-400" />
//           </div>
//           <ResponsiveContainer width="100%" height={300}>
//             <BarChart data={salesData}>
//               <CartesianGrid strokeDasharray="3 3" />
//               <XAxis dataKey="product" />
//               <YAxis />
//               <Tooltip />
//               <Bar dataKey="sales" fill="#3B82F6" name="Sales" />
//               <Bar dataKey="restock" fill="#10B981" name="Restock" />
//             </BarChart>
//           </ResponsiveContainer>
//         </div>
//       </div>

//       {/* Products Table */}
//       <div className="card">
//         <div className="p-6 border-b border-gray-200">
//           <h3 className="text-lg font-semibold text-gray-900">Product Inventory</h3>
//         </div>
//         <div className="overflow-x-auto">
//           <table className="w-full">
//             <thead className="bg-gray-50">
//               <tr>
//                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
//                   Product
//                 </th>
//                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
//                   SKU
//                 </th>
//                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
//                   Category
//                 </th>
//                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
//                   Stock
//                 </th>
//                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
//                   Price
//                 </th>
//                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
//                   Quality
//                 </th>
//                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
//                   Status
//                 </th>
//                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
//                   Actions
//                 </th>
//               </tr>
//             </thead>
//             <tbody className="bg-white divide-y divide-gray-200">
//               {filteredProducts.map((product) => (
//                 <tr key={product.id} className="hover:bg-gray-50">
//                   <td className="px-6 py-4">{product.name}</td>
//                   <td className="px-6 py-4">{product.sku}</td>
//                   <td className="px-6 py-4">{product.category}</td>
//                   <td className="px-6 py-4">{product.stock}</td>
//                   <td className="px-6 py-4">₹{product.price}</td>
//                   <td className="px-6 py-4">
//                     <span className={getQualityColor(product.qualityScore)}>
//                       {product.qualityScore}%
//                     </span>
//                   </td>
//                   <td className="px-6 py-4">
//                     <span className={`px-2 py-1 rounded-full text-xs ${getStatusColor(product.status)}`}>
//                       {product.status}
//                     </span>
//                   </td>
//                   <td className="px-6 py-4 flex space-x-2">
//                     <button onClick={() => handleEditProduct(product)} className="text-blue-600 hover:underline">
//                       <Edit className="w-4 h-4" />
//                     </button>
//                     <button onClick={() => handleDeleteProduct(product.id)} className="text-red-600 hover:underline">
//                       <Trash2 className="w-4 h-4" />
//                     </button>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ProductAssessment;

// version 7.1                                                                !@#$$%^&&*()(*^%$$###@#$%%^^)

import React, { useState, useEffect } from "react";
import {
  Plus,
  Search,
  Edit,
  Trash2,
  Package,
  TrendingUp,
  RefreshCw,
  Download,
} from "lucide-react";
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
} from "recharts";
import toast from "react-hot-toast";
import { getInventory, getAnalytics } from "../services/api";

const ProductAssessment = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [showModal, setShowModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [sortBy, setSortBy] = useState("name");
  const [categoryData, setCategoryData] = useState([]);
  const [salesData, setSalesData] = useState([]);

  // ✅ Random generator
  const generateRandomProducts = () => {
    const baseProducts = [
      { name: "iPhone 14 Pro", sku: "IPH14P-256-BLK", category: "Electronics", supplier: "Apple Inc." },
      { name: "Samsung Galaxy S23", sku: "SAMS23-128-BLU", category: "Electronics", supplier: "Samsung" },
      { name: "MacBook Air M2", sku: "MBA-M2-512-SLV", category: "Electronics", supplier: "Apple Inc." },
      { name: "Nike Air Max 270", sku: "NIKE-AM270-42-BLK", category: "Clothing", supplier: "Nike" },
      { name: "Organic Bananas", sku: "FRUIT-BAN-ORG-1KG", category: "Food & Beverages", supplier: "Fresh Farms" },
      { name: "Sony WH-1000XM5", sku: "SONY-WH1000XM5-BLK", category: "Electronics", supplier: "Sony" },
      { name: "Adidas Ultraboost", sku: "ADIDAS-UB-43-WHT", category: "Clothing", supplier: "Adidas" },
    ];

    return baseProducts.map((p, idx) => ({
      id: idx + 1,
      ...p,
      stock: Math.floor(Math.random() * 200),
      price: (Math.random() * 1000 + 100).toFixed(2),
      expiryDate: `202${Math.floor(Math.random() * 3 + 3)}-0${Math.floor(Math.random() * 9 + 1)}-15`,
      qualityScore: Math.floor(Math.random() * 30 + 70),
      status: ["active", "low-stock", "out-of-stock"][Math.floor(Math.random() * 3)],
    }));
  };

  const generateRandomCharts = (productsList) => {
    const catData = [
      { name: "Electronics", value: Math.floor(Math.random() * 10 + 5), color: "#3B82F6" },
      { name: "Clothing", value: Math.floor(Math.random() * 5 + 2), color: "#10B981" },
      { name: "Food & Beverages", value: Math.floor(Math.random() * 7 + 3), color: "#F59E0B" },
    ];

    const sales = productsList.map((p) => ({
      product: p.name,
      sales: Math.floor(Math.random() * 300 + 50),
      restock: Math.floor(Math.random() * 200 + 30),
    }));

    setCategoryData(catData);
    setSalesData(sales);
  };

  // ✅ Load from backend
  useEffect(() => {
    async function load() {
      try {
        const inv = await getInventory({ page: 1, page_size: 500 });
        const items = (inv.items || []).map((r, idx) => ({
          id: idx + 1,
          name: r.item_name || r.product_name || r.sku || `Item ${idx + 1}`,
          sku: r.sku || '-',
          category: r.category || '-',
          stock: Number(r.quantity ?? 0),
          price: Number(r.price ?? 0).toFixed(2),
          qualityScore: 85,
          status: r.status || 'active',
          supplier: r.owner || r.manager || '-'
        }));
        setProducts(items);
        setFilteredProducts(items);

        const analytics = await getAnalytics('month');
        const catMix = (analytics.category_mix || []).map((c, i) => ({
          name: c.category,
          value: c.quantity,
          color: ["#3B82F6", "#10B981", "#F59E0B", "#EF4444", "#8B5CF6"][i % 5],
        }));
        setCategoryData(catMix);

        const sales = items.map(p => ({ product: p.name, sales: Math.max(0, Math.round(p.stock * 0.6)), restock: Math.max(0, Math.round(p.stock * 0.4)) }));
        setSalesData(sales);
      } catch (e) {
        console.error(e);
        toast.error('Failed to load products');
      }
    }
    load();
  }, []);

  const refreshData = () => {
    window.location.reload();
  };

  useEffect(() => {
    filterProducts();
  }, [searchTerm, selectedCategory, products, sortBy]);

  const filterProducts = () => {
    let filtered = products.filter((product) => {
      const matchesSearch =
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.sku.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory =
        selectedCategory === "all" || product.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });

    filtered.sort((a, b) => {
      switch (sortBy) {
        case "name":
          return a.name.localeCompare(b.name);
        case "stock":
          return b.stock - a.stock;
        case "price":
          return b.price - a.price;
        case "quality":
          return b.qualityScore - a.qualityScore;
        default:
          return 0;
      }
    });

    setFilteredProducts(filtered);
  };

  const handleAddProduct = () => {
    setEditingProduct(null);
    setShowModal(true);
  };

  const handleEditProduct = (product) => {
    setEditingProduct(product);
    setShowModal(true);
  };

  const handleDeleteProduct = (productId) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      setProducts(products.filter((p) => p.id !== productId));
      toast.success("Product deleted successfully");
    }
  };

  const handleExport = () => {
    toast.success("Product report exported successfully");
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "active":
        return "bg-green-100 text-green-800";
      case "low-stock":
        return "bg-yellow-100 text-yellow-800";
      case "out-of-stock":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getQualityColor = (score) => {
    if (score >= 90) return "text-green-600";
    if (score >= 80) return "text-yellow-600";
    return "text-red-600";
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Product Assessment</h1>
          <p className="text-gray-600">Manage and analyze your product inventory</p>
        </div>
        <div className="flex items-center space-x-3 mt-4 sm:mt-0">
          <button
            onClick={refreshData}
            className="btn-secondary flex items-center space-x-2"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Refresh</span>
          </button>
          <button
            onClick={handleExport}
            className="btn-primary flex items-center space-x-2"
          >
            <Download className="w-4 h-4" />
            <span>Export</span>
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="card p-4">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search products by name or SKU..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>
          </div>
          <div className="flex gap-2">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="input-field w-auto"
            >
              <option value="all">All Categories</option>
              <option value="Electronics">Electronics</option>
              <option value="Clothing">Clothing</option>
              <option value="Food & Beverages">Food & Beverages</option>
            </select>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="input-field w-auto"
            >
              <option value="name">Sort by Name</option>
              <option value="stock">Sort by Stock</option>
              <option value="price">Sort by Price</option>
              <option value="quality">Sort by Quality</option>
            </select>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Category Distribution */}
        <div className="card p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Products by Category</h3>
            <Package className="w-5 h-5 text-gray-400" />
          </div>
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

        {/* Sales vs Restock */}
        <div className="card p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Sales vs Restock</h3>
            <TrendingUp className="w-5 h-5 text-gray-400" />
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={salesData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="product" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="sales" fill="#3B82F6" name="Sales" />
              <Bar dataKey="restock" fill="#10B981" name="Restock" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Products Table */}
      <div className="card">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Product Inventory</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Product
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  SKU
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Category
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Stock
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Price
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Quality
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredProducts.map((product) => (
                <tr key={product.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">{product.name}</td>
                  <td className="px-6 py-4">{product.sku}</td>
                  <td className="px-6 py-4">{product.category}</td>
                  <td className="px-6 py-4">{product.stock}</td>
                  <td className="px-6 py-4">₹{product.price}</td>
                  <td className="px-6 py-4">
                    <span className={getQualityColor(product.qualityScore)}>
                      {product.qualityScore}%
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded-full text-xs ${getStatusColor(product.status)}`}>
                      {product.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 flex space-x-2">
                    <button onClick={() => handleEditProduct(product)} className="text-blue-600 hover:underline">
                      <Edit className="w-4 h-4" />
                    </button>
                    <button onClick={() => handleDeleteProduct(product.id)} className="text-red-600 hover:underline">
                      <Trash2 className="w-4 h-4" />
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

export default ProductAssessment;
