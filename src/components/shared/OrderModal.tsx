import React from 'react';
import { X, Package, User, Calendar, FileText, Download } from 'lucide-react';
import { Order, OrderStatus } from '../../types';

interface OrderModalProps {
  order: Order | null;
  isOpen: boolean;
  onClose: () => void;
  canEdit?: boolean;
  onStatusUpdate?: (orderId: string, status: OrderStatus) => void;
}

const OrderModal: React.FC<OrderModalProps> = ({ 
  order, 
  isOpen, 
  onClose, 
  canEdit = false,
  onStatusUpdate 
}) => {
  if (!isOpen || !order) return null;

  const getStatusBadge = (status: OrderStatus) => {
    const badges = {
      processing: 'bg-yellow-100 text-yellow-800 border-yellow-200',
      printing: 'bg-blue-100 text-blue-800 border-blue-200',
      delivered: 'bg-green-100 text-green-800 border-green-200',
      hold: 'bg-gray-100 text-gray-800 border-gray-200',
      cancelled: 'bg-red-100 text-red-800 border-red-200',
    };
    return badges[status];
  };

  const handleStatusChange = (newStatus: OrderStatus) => {
    if (onStatusUpdate) {
      onStatusUpdate(order.id, newStatus);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">Order Details</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Basic Order Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="flex items-center space-x-2 mb-2">
                <Package className="h-5 w-5 text-blue-600" />
                <h3 className="font-medium text-gray-900">Order Information</h3>
              </div>
              <div className="space-y-2 text-sm">
                <div><span className="font-medium">Order ID:</span> #{order.id}</div>
                <div><span className="font-medium">Product:</span> {order.product}</div>
                <div><span className="font-medium">Quantity:</span> {order.quantity.toLocaleString()}</div>
              </div>
            </div>

            <div className="bg-gray-50 rounded-lg p-4">
              <div className="flex items-center space-x-2 mb-2">
                <User className="h-5 w-5 text-green-600" />
                <h3 className="font-medium text-gray-900">Customer Details</h3>
              </div>
              <div className="space-y-2 text-sm">
                <div><span className="font-medium">Name:</span> {order.customerName}</div>
                <div><span className="font-medium">Email:</span> {order.customerEmail}</div>
              </div>
            </div>
          </div>

          {/* Status and Dates */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="flex items-center space-x-2 mb-2">
                <Calendar className="h-5 w-5 text-purple-600" />
                <h3 className="font-medium text-gray-900">Timeline</h3>
              </div>
              <div className="space-y-2 text-sm">
                <div><span className="font-medium">Created:</span> {new Date(order.createdAt).toLocaleString()}</div>
                <div><span className="font-medium">Last Updated:</span> {new Date(order.updatedAt).toLocaleString()}</div>
                {order.deliveredAt && (
                  <div><span className="font-medium">Delivered:</span> {new Date(order.deliveredAt).toLocaleString()}</div>
                )}
              </div>
            </div>

            <div className="bg-gray-50 rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center space-x-2">
                  <FileText className="h-5 w-5 text-orange-600" />
                  <h3 className="font-medium text-gray-900">Status</h3>
                </div>
              </div>
              <div className="space-y-3">
                {canEdit && onStatusUpdate ? (
                  <select
                    value={order.status}
                    onChange={(e) => handleStatusChange(e.target.value as OrderStatus)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="processing">Processing</option>
                    <option value="printing">Printing</option>
                    <option value="delivered">Delivered</option>
                    <option value="hold">Hold</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                ) : (
                  <span className={`inline-flex px-3 py-1 text-sm font-medium rounded-full border capitalize ${getStatusBadge(order.status)}`}>
                    {order.status}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Remarks */}
          {order.remarks && (
            <div className="bg-gray-50 rounded-lg p-4">
              <h3 className="font-medium text-gray-900 mb-2">Special Requirements / Remarks</h3>
              <p className="text-sm text-gray-700 leading-relaxed">{order.remarks}</p>
            </div>
          )}

          {/* File Attachment */}
          {order.fileUrl && (
            <div className="bg-gray-50 rounded-lg p-4">
              <h3 className="font-medium text-gray-900 mb-2">Attached Files</h3>
              <button className="flex items-center space-x-2 text-blue-600 hover:text-blue-800 text-sm">
                <Download className="h-4 w-4" />
                <span>Download Design File</span>
              </button>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-gray-200 bg-gray-50 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default OrderModal;