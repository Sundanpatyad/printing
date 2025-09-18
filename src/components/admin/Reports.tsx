import React, { useState } from 'react';
import { Download, Calendar, BarChart3, FileText } from 'lucide-react';
import { mockOrders } from '../../data/mockData';

const Reports: React.FC = () => {
  const [dateRange, setDateRange] = useState('thisMonth');
  const [reportType, setReportType] = useState('orders');

  const generateReport = (type: 'pdf' | 'excel') => {
    // Mock export functionality
    console.log(`Exporting ${reportType} report as ${type} for ${dateRange}`);
    alert(`${type.toUpperCase()} export started! Check your downloads folder.`);
  };

  const getReportData = () => {
    const now = new Date();
    let startDate: Date;
    
    switch (dateRange) {
      case 'thisMonth':
        startDate = new Date(now.getFullYear(), now.getMonth(), 1);
        break;
      case 'lastMonth':
        startDate = new Date(now.getFullYear(), now.getMonth() - 1, 1);
        break;
      case 'last3Months':
        startDate = new Date(now.getFullYear(), now.getMonth() - 3, 1);
        break;
      case 'thisYear':
        startDate = new Date(now.getFullYear(), 0, 1);
        break;
      default:
        startDate = new Date(now.getFullYear(), now.getMonth(), 1);
    }

    const filteredOrders = mockOrders.filter(order => 
      new Date(order.createdAt) >= startDate
    );

    return {
      totalOrders: filteredOrders.length,
      deliveredOrders: filteredOrders.filter(o => o.status === 'delivered').length,
      pendingOrders: filteredOrders.filter(o => ['processing', 'printing'].includes(o.status)).length,
      cancelledOrders: filteredOrders.filter(o => ['cancelled', 'hold'].includes(o.status)).length,
      totalQuantity: filteredOrders.reduce((sum, o) => sum + o.quantity, 0),
      orders: filteredOrders,
    };
  };

  const reportData = getReportData();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Reports & Analytics</h1>
        <p className="text-gray-600">Generate and export detailed reports</p>
      </div>

      {/* Report Configuration */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Report Configuration</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Date Range
            </label>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <select
                value={dateRange}
                onChange={(e) => setDateRange(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white"
              >
                <option value="thisMonth">This Month</option>
                <option value="lastMonth">Last Month</option>
                <option value="last3Months">Last 3 Months</option>
                <option value="thisYear">This Year</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Report Type
            </label>
            <div className="relative">
              <BarChart3 className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <select
                value={reportType}
                onChange={(e) => setReportType(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white"
              >
                <option value="orders">Order Summary</option>
                <option value="detailed">Detailed Orders</option>
                <option value="customers">Customer Report</option>
                <option value="performance">Performance Report</option>
              </select>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-col sm:flex-row gap-4">
          <button
            onClick={() => generateReport('pdf')}
            className="flex items-center justify-center px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
          >
            <FileText className="h-4 w-4 mr-2" />
            Export as PDF
          </button>
          <button
            onClick={() => generateReport('excel')}
            className="flex items-center justify-center px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
          >
            <Download className="h-4 w-4 mr-2" />
            Export as Excel
          </button>
        </div>
      </div>

      {/* Report Preview */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-6">Report Preview</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
            <div className="text-blue-600 text-2xl font-bold">{reportData.totalOrders}</div>
            <div className="text-blue-800 text-sm font-medium">Total Orders</div>
          </div>
          <div className="bg-green-50 rounded-lg p-4 border border-green-200">
            <div className="text-green-600 text-2xl font-bold">{reportData.deliveredOrders}</div>
            <div className="text-green-800 text-sm font-medium">Delivered Orders</div>
          </div>
          <div className="bg-yellow-50 rounded-lg p-4 border border-yellow-200">
            <div className="text-yellow-600 text-2xl font-bold">{reportData.pendingOrders}</div>
            <div className="text-yellow-800 text-sm font-medium">Pending Orders</div>
          </div>
          <div className="bg-red-50 rounded-lg p-4 border border-red-200">
            <div className="text-red-600 text-2xl font-bold">{reportData.cancelledOrders}</div>
            <div className="text-red-800 text-sm font-medium">Cancelled/Hold</div>
          </div>
        </div>

        <div className="border border-gray-200 rounded-lg overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Order ID</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Customer</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Product</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Quantity</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {reportData.orders.slice(0, 10).map((order) => (
                <tr key={order.id}>
                  <td className="px-4 py-3 text-sm font-medium text-gray-900">#{order.id}</td>
                  <td className="px-4 py-3 text-sm text-gray-900">{order.customerName}</td>
                  <td className="px-4 py-3 text-sm text-gray-900">{order.product}</td>
                  <td className="px-4 py-3 text-sm text-gray-900">{order.quantity.toLocaleString()}</td>
                  <td className="px-4 py-3 text-sm">
                    <span className="capitalize px-2 py-1 text-xs font-semibold rounded-full bg-gray-100 text-gray-800">
                      {order.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-500">
                    {new Date(order.createdAt).toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {reportData.orders.length > 10 && (
          <div className="mt-4 text-sm text-gray-500 text-center">
            Showing 10 of {reportData.orders.length} orders. Export full report for complete data.
          </div>
        )}
      </div>
    </div>
  );
};

export default Reports;