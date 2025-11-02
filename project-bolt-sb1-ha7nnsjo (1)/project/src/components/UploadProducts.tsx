import { Mic, Upload, Image, DollarSign, Tag, Package } from 'lucide-react';
import { useState } from 'react';

const UploadProducts = () => {
  const [isRecording, setIsRecording] = useState(false);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-gray-800 mb-2">Upload Products</h2>
        <p className="text-gray-600">Add new products to your catalog with ease.</p>
      </div>

      <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-8 border border-pink-100">
        <form className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                <div className="flex items-center space-x-2">
                  <Tag className="w-4 h-4" />
                  <span>Product Name</span>
                </div>
              </label>
              <div className="relative">
                <input
                  type="text"
                  placeholder="Enter product name..."
                  className="w-full px-4 py-3 bg-rose-50/50 border border-pink-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-300"
                />
                <button
                  type="button"
                  onClick={() => setIsRecording(!isRecording)}
                  className={`absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-lg transition-all ${
                    isRecording
                      ? 'bg-rose-500 text-white animate-pulse'
                      : 'bg-rose-100 text-rose-600 hover:bg-rose-200'
                  }`}
                >
                  <Mic className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                <div className="flex items-center space-x-2">
                  <Package className="w-4 h-4" />
                  <span>Category</span>
                </div>
              </label>
              <select className="w-full px-4 py-3 bg-rose-50/50 border border-pink-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-300">
                <option>Select category...</option>
                <option>Clothing</option>
                <option>Accessories</option>
                <option>Jewelry</option>
                <option>Shoes</option>
                <option>Bags</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Description
            </label>
            <div className="relative">
              <textarea
                rows={4}
                placeholder="Describe your product..."
                className="w-full px-4 py-3 bg-rose-50/50 border border-pink-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-300 resize-none"
              />
              <button
                type="button"
                className="absolute right-3 top-3 p-2 rounded-lg bg-rose-100 text-rose-600 hover:bg-rose-200 transition-all"
              >
                <Mic className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                <div className="flex items-center space-x-2">
                  <DollarSign className="w-4 h-4" />
                  <span>Price</span>
                </div>
              </label>
              <input
                type="number"
                placeholder="0.00"
                className="w-full px-4 py-3 bg-rose-50/50 border border-pink-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-300"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Stock Quantity
              </label>
              <input
                type="number"
                placeholder="0"
                className="w-full px-4 py-3 bg-rose-50/50 border border-pink-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-300"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                SKU
              </label>
              <input
                type="text"
                placeholder="Product SKU"
                className="w-full px-4 py-3 bg-rose-50/50 border border-pink-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-300"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              <div className="flex items-center space-x-2">
                <Image className="w-4 h-4" />
                <span>Product Images</span>
              </div>
            </label>
            <div className="border-2 border-dashed border-pink-200 rounded-xl p-8 text-center bg-rose-50/30 hover:bg-rose-50/50 transition-colors cursor-pointer">
              <Upload className="w-12 h-12 text-rose-400 mx-auto mb-4" />
              <p className="text-gray-700 font-medium mb-1">
                Click to upload or drag and drop
              </p>
              <p className="text-sm text-gray-500">PNG, JPG up to 10MB</p>
            </div>
          </div>

          <div className="flex space-x-4 pt-4">
            <button
              type="submit"
              className="flex-1 py-3 bg-gradient-to-r from-rose-400 to-purple-400 text-white rounded-xl font-semibold hover:from-rose-500 hover:to-purple-500 transition-all shadow-lg shadow-rose-200"
            >
              Upload Product
            </button>
            <button
              type="button"
              className="px-8 py-3 bg-gray-100 text-gray-700 rounded-xl font-semibold hover:bg-gray-200 transition-all"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UploadProducts;
