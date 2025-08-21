// import React, { useState, useCallback } from 'react';
// import { Upload, FileText, CheckCircle, AlertCircle, Download, Trash2, Eye } from 'lucide-react';
// import toast from 'react-hot-toast';

// const UploadCSV = () => {
//   const [uploadedFiles, setUploadedFiles] = useState([]);
//   const [isDragging, setIsDragging] = useState(false);
//   const [previewData, setPreviewData] = useState(null);
//   const [showPreview, setShowPreview] = useState(false);

//   const handleDragOver = useCallback((e) => {
//     e.preventDefault();
//     setIsDragging(true);
//   }, []);

//   const handleDragLeave = useCallback((e) => {
//     e.preventDefault();
//     setIsDragging(false);
//   }, []);

//   const handleDrop = useCallback((e) => {
//     e.preventDefault();
//     setIsDragging(false);
    
//     const files = Array.from(e.dataTransfer.files);
//     handleFiles(files);
//   }, []);

//   const handleFileSelect = (e) => {
//     const files = Array.from(e.target.files);
//     handleFiles(files);
//   };

//   const handleFiles = (files) => {
//     const csvFiles = files.filter(file => 
//       file.type === 'text/csv' || file.name.endsWith('.csv')
//     );

//     if (csvFiles.length === 0) {
//       toast.error('Please select valid CSV files only');
//       return;
//     }

//     const newFiles = csvFiles.map(file => ({
//       id: Date.now() + Math.random(),
//       name: file.name,
//       size: file.size,
//       type: file.type,
//       status: 'pending',
//       uploadedAt: new Date(),
//       file: file
//     }));

//     setUploadedFiles(prev => [...prev, ...newFiles]);
//     toast.success(`${csvFiles.length} CSV file(s) selected`);
//   };

//   const processFile = async (fileObj) => {
//     try {
//       fileObj.status = 'processing';
//       setUploadedFiles(prev => [...prev]);

//       // Simulate file processing
//       await new Promise(resolve => setTimeout(resolve, 2000));

//       // Simulate CSV parsing
//       const mockData = [
//         { id: 1, name: 'Product A', category: 'Electronics', stock: 150, price: 299.99 },
//         { id: 2, name: 'Product B', category: 'Clothing', stock: 75, price: 49.99 },
//         { id: 3, name: 'Product C', category: 'Home', stock: 200, price: 89.99 },
//         { id: 4, name: 'Product D', category: 'Sports', stock: 50, price: 129.99 },
//         { id: 5, name: 'Product E', category: 'Books', stock: 300, price: 19.99 }
//       ];

//       fileObj.status = 'completed';
//       fileObj.processedRows = mockData.length;
//       fileObj.data = mockData;
      
//       setUploadedFiles(prev => [...prev]);
//       toast.success(`${fileObj.name} processed successfully!`);
//     } catch (error) {
//       fileObj.status = 'error';
//       setUploadedFiles(prev => [...prev]);
//       toast.error(`Error processing ${fileObj.name}`);
//     }
//   };

//   const handleProcessAll = () => {
//     const pendingFiles = uploadedFiles.filter(f => f.status === 'pending');
//     pendingFiles.forEach(processFile);
//     toast.success(`Processing ${pendingFiles.length} files...`);
//   };

//   const handlePreview = (fileObj) => {
//     if (fileObj.data) {
//       setPreviewData(fileObj.data);
//       setShowPreview(true);
//     }
//   };

//   const handleDelete = (fileId) => {
//     setUploadedFiles(prev => prev.filter(f => f.id !== fileId));
//     toast.success('File removed');
//   };

//   const handleDownloadTemplate = () => {
//     const template = `Product Name,Category,Stock,Price,Supplier,Expiry Date
// Sample Product,Electronics,100,299.99,Supplier A,2024-12-31
// Sample Product 2,Clothing,50,49.99,Supplier B,2024-06-30`;
    
//     const blob = new Blob([template], { type: 'text/csv' });
//     const url = window.URL.createObjectURL(blob);
//     const a = document.createElement('a');
//     a.href = url;
//     a.download = 'product_template.csv';
//     a.click();
//     window.URL.revokeObjectURL(url);
//     toast.success('Template downloaded!');
//   };

//   const getStatusIcon = (status) => {
//     switch (status) {
//       case 'completed':
//         return <CheckCircle className="w-5 h-5 text-green-500" />;
//       case 'processing':
//         return <div className="w-5 h-5 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />;
//       case 'error':
//         return <AlertCircle className="w-5 h-5 text-red-500" />;
//       default:
//         return <FileText className="w-5 h-5 text-gray-400" />;
//     }
//   };

//   const getStatusText = (status) => {
//     switch (status) {
//       case 'completed':
//         return 'Completed';
//       case 'processing':
//         return 'Processing...';
//       case 'error':
//         return 'Error';
//       default:
//         return 'Pending';
//     }
//   };

//   return (
//     <div className="p-6">
//       <div className="mb-8">
//         <h1 className="text-3xl font-bold text-gray-900 mb-2">Upload CSV</h1>
//         <p className="text-gray-600">Import product data, inventory updates, and regional information via CSV files</p>
//       </div>

//       {/* Upload Area */}
//       <div className="grid lg:grid-cols-3 gap-6">
//         <div className="lg:col-span-2">
//           <div
//             className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
//               isDragging 
//                 ? 'border-blue-500 bg-blue-50' 
//                 : 'border-gray-300 hover:border-gray-400'
//             }`}
//             onDragOver={handleDragOver}
//             onDragLeave={handleDragLeave}
//             onDrop={handleDrop}
//           >
//             <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
//             <h3 className="text-lg font-semibold text-gray-900 mb-2">
//               Drop CSV files here or click to browse
//             </h3>
//             <p className="text-gray-600 mb-4">
//               Supports .csv files up to 10MB. Drag and drop multiple files at once.
//             </p>
//             <input
//               type="file"
//               multiple
//               accept=".csv"
//               onChange={handleFileSelect}
//               className="hidden"
//               id="file-upload"
//             />
//             <label
//               htmlFor="file-upload"
//               className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors cursor-pointer"
//             >
//               <Upload className="w-4 h-4 mr-2" />
//               Choose Files
//             </label>
//           </div>

//           {/* Template Download */}
//           <div className="mt-4 p-4 bg-gray-50 rounded-lg">
//             <div className="flex items-center justify-between">
//               <div>
//                 <h4 className="font-semibold text-gray-900">Need a template?</h4>
//                 <p className="text-sm text-gray-600">Download our CSV template to ensure proper formatting</p>
//               </div>
//               <button
//                 onClick={handleDownloadTemplate}
//                 className="flex items-center px-3 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
//               >
//                 <Download className="w-4 h-4 mr-2" />
//                 Download Template
//               </button>
//             </div>
//           </div>
//         </div>

//         {/* Upload Stats */}
//         <div className="bg-white rounded-lg border border-gray-200 p-6">
//           <h3 className="text-lg font-semibold text-gray-900 mb-4">Upload Statistics</h3>
//           <div className="space-y-4">
//             <div className="flex justify-between">
//               <span className="text-gray-600">Total Files:</span>
//               <span className="font-semibold">{uploadedFiles.length}</span>
//             </div>
//             <div className="flex justify-between">
//               <span className="text-gray-600">Completed:</span>
//               <span className="font-semibold text-green-600">
//                 {uploadedFiles.filter(f => f.status === 'completed').length}
//               </span>
//             </div>
//             <div className="flex justify-between">
//               <span className="text-gray-600">Processing:</span>
//               <span className="font-semibold text-blue-600">
//                 {uploadedFiles.filter(f => f.status === 'processing').length}
//               </span>
//             </div>
//             <div className="flex justify-between">
//               <span className="text-gray-600">Pending:</span>
//               <span className="font-semibold text-gray-600">
//                 {uploadedFiles.filter(f => f.status === 'pending').length}
//               </span>
//             </div>
//             <div className="flex justify-between">
//               <span className="text-gray-600">Errors:</span>
//               <span className="font-semibold text-red-600">
//                 {uploadedFiles.filter(f => f.status === 'error').length}
//               </span>
//             </div>
//           </div>

//           {uploadedFiles.filter(f => f.status === 'pending').length > 0 && (
//             <button
//               onClick={handleProcessAll}
//               className="w-full mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
//             >
//               Process All Pending
//             </button>
//           )}
//         </div>
//       </div>

//       {/* File List */}
//       {uploadedFiles.length > 0 && (
//         <div className="mt-8">
//           <h3 className="text-xl font-semibold text-gray-900 mb-4">Uploaded Files</h3>
//           <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
//             <div className="overflow-x-auto">
//               <table className="w-full">
//                 <thead className="bg-gray-50">
//                   <tr>
//                     <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                       File
//                     </th>
//                     <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                       Size
//                     </th>
//                     <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                       Status
//                     </th>
//                     <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                       Uploaded
//                     </th>
//                     <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                       Actions
//                     </th>
//                   </tr>
//                 </thead>
//                 <tbody className="bg-white divide-y divide-gray-200">
//                   {uploadedFiles.map((file) => (
//                     <tr key={file.id}>
//                       <td className="px-6 py-4 whitespace-nowrap">
//                         <div className="flex items-center">
//                           <FileText className="w-5 h-5 text-gray-400 mr-3" />
//                           <div>
//                             <div className="text-sm font-medium text-gray-900">{file.name}</div>
//                             <div className="text-sm text-gray-500">{file.type}</div>
//                           </div>
//                         </div>
//                       </td>
//                       <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
//                         {(file.size / 1024).toFixed(1)} KB
//                       </td>
//                       <td className="px-6 py-4 whitespace-nowrap">
//                         <div className="flex items-center">
//                           {getStatusIcon(file.status)}
//                           <span className="ml-2 text-sm text-gray-900">
//                             {getStatusText(file.status)}
//                           </span>
//                           {file.processedRows && (
//                             <span className="ml-2 text-xs text-gray-500">
//                               ({file.processedRows} rows)
//                             </span>
//                           )}
//                         </div>
//                       </td>
//                       <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
//                         {file.uploadedAt.toLocaleDateString()}
//                       </td>
//                       <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
//                         <div className="flex space-x-2">
//                           {file.status === 'completed' && (
//                             <button
//                               onClick={() => handlePreview(file)}
//                               className="text-blue-600 hover:text-blue-900"
//                               title="Preview data"
//                             >
//                               <Eye className="w-4 h-4" />
//                             </button>
//                           )}
//                           <button
//                             onClick={() => handleDelete(file.id)}
//                             className="text-red-600 hover:text-red-900"
//                             title="Delete file"
//                           >
//                             <Trash2 className="w-4 h-4" />
//                           </button>
//                         </div>
//                       </td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Preview Modal */}
//       {showPreview && previewData && (
//         <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
//           <div className="bg-white rounded-lg p-6 max-w-4xl w-full mx-4 max-h-96 overflow-y-auto">
//             <div className="flex justify-between items-center mb-4">
//               <h3 className="text-lg font-semibold text-gray-900">Data Preview</h3>
//               <button
//                 onClick={() => setShowPreview(false)}
//                 className="text-gray-400 hover:text-gray-600"
//               >
//                 ✕
//               </button>
//             </div>
//             <div className="overflow-x-auto">
//               <table className="w-full border border-gray-200">
//                 <thead className="bg-gray-50">
//                   <tr>
//                     {Object.keys(previewData[0] || {}).map((key) => (
//                       <th key={key} className="px-4 py-2 text-left text-sm font-medium text-gray-900 border-b">
//                         {key}
//                       </th>
//                     ))}
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {previewData.map((row, index) => (
//                     <tr key={index} className="border-b">
//                       {Object.values(row).map((value, cellIndex) => (
//                         <td key={cellIndex} className="px-4 py-2 text-sm text-gray-900">
//                           {value}
//                         </td>
//                       ))}
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default UploadCSV;


// new bro 

import { useCallback, useState } from "react";
import { uploadCSV } from "../services/api";
import { Upload, FileText, CheckCircle2, AlertCircle, Loader2, Download, Trash2 } from "lucide-react";
import toast from "react-hot-toast";

function UploadCSV() {
  const [file, setFile] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [lastResult, setLastResult] = useState(null);

  const onDrop = useCallback((e) => {
    e.preventDefault();
    setIsDragging(false);
    const picked = e.dataTransfer.files?.[0];
    if (picked && picked.name.endsWith(".csv")) {
      setFile(picked);
      toast.success(`Selected: ${picked.name}`);
    } else {
      toast.error("Please drop a .csv file");
    }
  }, []);

  const handleBrowse = (e) => {
    const picked = e.target.files?.[0];
    if (picked) setFile(picked);
  };

  const handleUpload = async () => {
    if (!file) {
      toast.error("Please select a CSV file first");
      return;
    }
    const formData = new FormData();
    formData.append("file", file);
    setUploading(true);
    setLastResult(null);
    try {
      const result = await uploadCSV(formData);
      setLastResult(result);
      toast.success(`Uploaded ${result.rows ?? 0} rows from ${file.name}`);
    } catch (err) {
      console.error(err);
      toast.error("Upload failed");
    } finally {
      setUploading(false);
    }
  };

  const clearFile = () => {
    setFile(null);
    setLastResult(null);
  };

  return (
    <div className="p-6 space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Upload CSV</h2>
        <p className="text-gray-600">Import inventory data to refresh all dashboards</p>
      </div>

      {/* Dropzone */}
      <div
        className={`border-2 border-dashed rounded-xl p-8 transition-colors bg-white ${
          isDragging ? "border-primary-500 bg-primary-50" : "border-gray-300 hover:border-gray-400"
        }`}
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={onDrop}
      >
        <div className="flex flex-col items-center text-center">
          <Upload className="w-12 h-12 text-gray-400 mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 mb-1">Drag & drop your CSV here</h3>
          <p className="text-gray-600 mb-4">or click to browse from your computer</p>
          <label className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 cursor-pointer">
            <FileText className="w-4 h-4 mr-2" /> Choose file
            <input type="file" accept=".csv" onChange={handleBrowse} className="hidden" />
          </label>
          {file && (
            <div className="mt-4 flex items-center space-x-2 text-sm text-gray-700">
              <CheckCircle2 className="w-4 h-4 text-green-600" />
              <span>{file.name}</span>
              <button onClick={clearFile} className="text-red-600 hover:underline flex items-center">
                <Trash2 className="w-3 h-3 mr-1" /> Remove
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="text-sm text-gray-600">
          Templates: 
          <a className="text-blue-600 hover:underline ml-1" href="/sample_inventory.csv" download>
            small sample
          </a>
          <span className="mx-1">•</span>
          <a className="text-blue-600 hover:underline" href="/sample_inventory_large.csv" download>
            large sample
          </a>
        </div>
        <button
          onClick={handleUpload}
          disabled={uploading || !file}
          className={`inline-flex items-center px-5 py-2 rounded-lg text-white ${
            uploading || !file ? "bg-blue-400 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700"
          }`}
        >
          {uploading ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" /> Uploading...
            </>
          ) : (
            <>
              <Upload className="w-4 h-4 mr-2" /> Upload & Save
            </>
          )}
        </button>
      </div>

      {/* Result */}
      {lastResult && (
        <div className="p-4 bg-green-50 border border-green-200 rounded-lg flex items-start space-x-3">
          <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5" />
          <div className="text-sm text-green-900">
            <div className="font-semibold">Upload successful</div>
            <div>Rows stored: {lastResult.rows ?? 0}</div>
            {Array.isArray(lastResult.columns) && lastResult.columns.length > 0 && (
              <div className="mt-1 text-green-800">Columns: {lastResult.columns.join(", ")}</div>
            )}
          </div>
        </div>
      )}

      {/* Help */}
      <div className="p-4 bg-gray-50 rounded-lg text-sm text-gray-700 flex items-start space-x-3">
        <AlertCircle className="w-5 h-5 text-gray-500 mt-0.5" />
        <div>
          Ensure headers include: <code className="font-mono">item_name, quantity, price, category, reorder_level, discount, status, region, last_updated</code>.
          Minor variations are auto-normalized.
        </div>
      </div>
    </div>
  );
}

export default UploadCSV;
