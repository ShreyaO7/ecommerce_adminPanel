
import { DeleteOutlined, SafetyCertificateOutlined } from '@ant-design/icons';

const AddToCartProducts = () => {
  return (
    <div className="min-h-screen bg-[#f1f3f6] dark:bg-zinc-950 p-4 transition-colors duration-300">
      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-4">
        
        {/* LEFT SECTION: Items List */}
        <div className="flex-1">
          <div className="bg-white dark:bg-zinc-900 shadow-sm rounded-sm">
            {/* Header */}
            <div className="p-4 border-b border-gray-200 dark:border-zinc-800">
              <h2 className="text-lg font-medium text-gray-900 dark:text-white">My Cart (1)</h2>
            </div>

            {/* Item Row */}
            <div className="p-6 flex flex-col md:flex-row gap-6 border-b border-gray-100 dark:border-zinc-800">
              <div className="w-full md:w-32 flex flex-col items-center gap-4">
                <img 
                  src="https://rukminim2.flixcart.com/image/312/312/xif0q/mobile/k/l/l/-original-imagtc5nzgftm8yx.jpeg" 
                  alt="Product" 
                  className="h-28 object-contain"
                />
                <div className="flex items-center border border-gray-300 dark:border-zinc-700 rounded-full overflow-hidden">
                  <button className="px-3 py-1 bg-gray-50 dark:bg-zinc-800 dark:text-white hover:bg-gray-100">-</button>
                  <input type="text" value="1" className="w-10 text-center bg-transparent dark:text-white text-sm outline-none" readOnly />
                  <button className="px-3 py-1 bg-gray-50 dark:bg-zinc-800 dark:text-white hover:bg-gray-100">+</button>
                </div>
              </div>

              <div className="flex-1">
                <div className="flex justify-between">
                  <div>
                    <h3 className="text-lg text-gray-900 dark:text-gray-100 hover:text-blue-600 cursor-pointer">
                      Apple iPhone 15 (Blue, 128 GB)
                    </h3>
                    <p className="text-sm text-gray-500 dark:text-zinc-400 mt-1">Seller: RetailNet</p>
                  </div>
                  <div className="text-right text-sm text-gray-900 dark:text-gray-300">
                    Delivery by 11 PM, Tomorrow | <span className="text-green-600 font-medium">Free</span>
                  </div>
                </div>

                <div className="mt-4 flex items-baseline gap-3">
                  <span className="text-2xl font-bold text-gray-900 dark:text-white">₹65,999</span>
                  <span className="text-gray-500 line-through text-sm">₹79,900</span>
                  <span className="text-green-600 font-bold text-sm">17% Off</span>
                </div>

                <div className="mt-8 flex gap-6">
                  <button className="text-gray-900 dark:text-white font-bold text-sm uppercase hover:text-blue-600">Save for later</button>
                  <button className="text-gray-900 dark:text-white font-bold text-sm uppercase hover:text-red-500 flex items-center gap-1">
                    <DeleteOutlined /> Remove
                  </button>
                </div>
              </div>
            </div>

            {/* Footer Place Order Button Area */}
            <div className="p-4 flex justify-end sticky bottom-0 bg-white dark:bg-zinc-900 shadow-[0_-2px_10px_rgba(0,0,0,0.05)] border-t border-gray-100 dark:border-zinc-800">
              <button className="bg-[#fb641b] text-white px-16 py-3 font-bold text-lg rounded-sm shadow-md hover:bg-[#e65a16] transition-colors">
                PLACE ORDER
              </button>
            </div>
          </div>
        </div>

        {/* RIGHT SECTION: Price Summary */}
        <div className="w-full lg:w-[380px]">
          <div className="bg-white dark:bg-zinc-900 shadow-sm rounded-sm sticky top-4">
            <div className="p-4 border-b border-gray-200 dark:border-zinc-800">
              <h2 className="text-gray-500 dark:text-zinc-400 font-bold text-sm uppercase">Price Details</h2>
            </div>
            
            <div className="p-4 space-y-4">
              <div className="flex justify-between text-gray-900 dark:text-gray-200">
                <span>Price (1 item)</span>
                <span>₹79,900</span>
              </div>
              <div className="flex justify-between text-gray-900 dark:text-gray-200">
                <span>Discount</span>
                <span className="text-green-600">− ₹13,901</span>
              </div>
              <div className="flex justify-between text-gray-900 dark:text-gray-200">
                <span>Delivery Charges</span>
                <span className="text-green-600">Free</span>
              </div>

              <div className="border-t border-dashed border-gray-300 dark:border-zinc-700 my-4"></div>
              
              <div className="flex justify-between text-lg font-bold text-gray-900 dark:text-white">
                <span>Total Amount</span>
                <span>₹65,999</span>
              </div>

              <div className="border-t border-dashed border-gray-300 dark:border-zinc-700 my-4"></div>
              
              <p className="text-green-600 font-bold text-sm">
                You will save ₹13,901 on this order
              </p>
            </div>
          </div>

          <div className="mt-4 flex items-center gap-3 px-2">
            <SafetyCertificateOutlined className="text-2xl text-gray-400" />
            <p className="text-xs font-bold text-gray-500 dark:text-zinc-500 uppercase leading-tight">
              Safe and Secure Payments. 100% Authentic products.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default AddToCartProducts;