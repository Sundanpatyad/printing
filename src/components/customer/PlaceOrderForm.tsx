import React, { useState } from 'react';
import { Plus, Upload, Package } from 'lucide-react';

interface PlaceOrderFormProps {
  customerId: string;
  customerName: string;
  customerEmail: string;
}

const PlaceOrderForm: React.FC<PlaceOrderFormProps> = ({
  customerId,
  customerName,
  customerEmail
}) => {
  const [formData, setFormData] = useState({
    product: '',
    quantity: '',
    remarks: '',
    file: null as File | null,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    setFormData(prev => ({
      ...prev,
      file
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    setTimeout(() => {
      console.log('Order submitted:', {
        customerId,
        customerName,
        customerEmail,
        ...formData,
      });
      setIsSubmitting(false);
      setSubmitted(true);
      setFormData({
        product: '',
        quantity: '',
        remarks: '',
        file: null,
      });
      
      // Reset success message after 5 seconds
      setTimeout(() => setSubmitted(false), 5000);
    }, 2000);
  };

  if (submitted) {
    return (
      <div className="max-w-2xl mx-auto">
        <div className="bg-green-50 border border-green-200 rounded-lg p-8 text-center">
          <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
            <Package className="h-8 w-8 text-green-600" />
          </div>
          <h2 className="text-xl font-semibold text-green-800 mb-2">Order Submitted Successfully!</h2>
          <p className="text-green-600 mb-6">
            Your order has been received and is now being processed. You'll receive updates on the order status.
          </p>
          <button
            onClick={() => setSubmitted(false)}
            className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
          >
            Place Another Order
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Place New Order</h1>
        <p className="text-gray-600">Submit a new hologram printing order</p>
      </div>

      <div className="max-w-2xl">
        <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="space-y-6">
            {/* Product Selection */}
            <div>
              <label htmlFor="product" className="block text-sm font-medium text-gray-700 mb-2">
                Product Type *
              </label>
              <select
                id="product"
                name="product"
                value={formData.product}
                onChange={handleInputChange}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">Select a product</option>
                <option value="Security Hologram Labels">Security Hologram Labels</option>
                <option value="Authentication Holograms">Authentication Holograms</option>
                <option value="Tamper Evident Holograms">Tamper Evident Holograms</option>
                <option value="3D Holograms">3D Holograms</option>
                <option value="Custom Holographic Stickers">Custom Holographic Stickers</option>
                <option value="Holographic Packaging">Holographic Packaging</option>
                <option value="ID Card Holograms">ID Card Holograms</option>
              </select>
            </div>

            {/* Quantity */}
            <div>
              <label htmlFor="quantity" className="block text-sm font-medium text-gray-700 mb-2">
                Quantity *
              </label>
              <input
                type="number"
                id="quantity"
                name="quantity"
                value={formData.quantity}
                onChange={handleInputChange}
                min="1"
                required
                placeholder="Enter quantity"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Remarks */}
            <div>
              <label htmlFor="remarks" className="block text-sm font-medium text-gray-700 mb-2">
                Special Requirements / Remarks
              </label>
              <textarea
                id="remarks"
                name="remarks"
                value={formData.remarks}
                onChange={handleInputChange}
                rows={4}
                placeholder="Any special requirements, design specifications, or additional notes..."
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-vertical"
              />
            </div>

            {/* File Upload */}
            <div>
              <label htmlFor="file" className="block text-sm font-medium text-gray-700 mb-2">
                Design File (Optional)
              </label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6">
                <div className="text-center">
                  <Upload className="mx-auto h-12 w-12 text-gray-400" />
                  <div className="mt-4">
                    <label htmlFor="file" className="cursor-pointer">
                      <span className="mt-2 block text-sm font-medium text-gray-900">
                        Upload design file
                      </span>
                      <span className="mt-1 block text-sm text-gray-500">
                        PNG, JPG, PDF up to 10MB
                      </span>
                    </label>
                    <input
                      type="file"
                      id="file"
                      onChange={handleFileChange}
                      accept=".png,.jpg,.jpeg,.pdf"
                      className="sr-only"
                    />
                  </div>
                </div>
              </div>
              {formData.file && (
                <div className="mt-2 text-sm text-gray-600">
                  Selected file: {formData.file.name}
                </div>
              )}
            </div>

            {/* Customer Info Display */}
            <div className="bg-gray-50 rounded-lg p-4">
              <h3 className="text-sm font-medium text-gray-700 mb-2">Order Details</h3>
              <div className="space-y-1 text-sm text-gray-600">
                <p><span className="font-medium">Customer:</span> {customerName}</p>
                <p><span className="font-medium">Email:</span> {customerEmail}</p>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting || !formData.product || !formData.quantity}
              className="w-full flex justify-center items-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {isSubmitting ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Submitting Order...
                </>
              ) : (
                <>
                  <Plus className="h-4 w-4 mr-2" />
                  Place Order
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PlaceOrderForm;