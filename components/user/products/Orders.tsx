import React from 'react';
import { RightOutlined, SearchOutlined } from '@ant-design/icons';

const Orders = () => {
  // Sample Data
  const orders = [
    {
      id: "ORD123456789",
      status: "Delivered",
      statusColor: "text-green-600",
      date: "On 12 Oct, 2025",
      name: "Roadster Men Cotton Pure Cotton T-shirt",
      size: "M",
      image: "https://bit.ly/3PJL7X8",
    },
    {
      id: "ORD987654321",
      status: "Cancelled",
      statusColor: "text-red-500",
      date: "On 05 Sep, 2025",
      name: "H&M Regular Fit Sweatshirt",
      size: "L",
      image: "https://bit.ly/3PJL7X8",
    }
  ];

  return (
    <div className="min-h-screen bg-[#f1f3f6] dark:bg-zinc-950 p-4 md:p-8 transition-colors duration-300">
      <div className="max-w-4xl mx-auto">
        
        {/* Header Section */}
        <div className="mb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <h1 className="text-xl font-bold text-gray-800 dark:text-white uppercase tracking-tight">
            All Orders
          </h1>
          
          {/* Search Bar like Myntra */}
          <div className="relative flex-1 max-w-md">
            <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400">
              <SearchOutlined />
            </span>
            <input 
              type="text" 
              placeholder="Search in orders" 
              className="w-full pl-10 pr-4 py-2 bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-sm text-sm outline-none focus:border-gray-400 dark:focus:border-zinc-600 dark:text-white"
            />
          </div>
        </div>

        {/* Orders List */}
        <div className="space-y-4">
          {orders.map((order) => (
            <div 
              key={order.id} 
              className="bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 p-4 rounded-sm hover:shadow-md transition-shadow cursor-pointer flex items-center justify-between group"
            >
              <div className="flex gap-4">
                {/* Product Image */}
                <div className="w-16 h-20 bg-gray-100 dark:bg-zinc-800 overflow-hidden flex-shrink-0">
                  <img 
                    src={order.image} 
                    alt="product" 
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Order Info */}
                <div className="flex flex-col justify-center">
                  <span className={`text-sm font-bold ${order.statusColor}`}>
                    {order.status}
                  </span>
                  <span className="text-xs text-gray-500 dark:text-zinc-400 mt-0.5">
                    {order.date}
                  </span>
                  <p className="text-sm text-gray-800 dark:text-gray-200 mt-2 font-medium truncate max-w-[200px] md:max-w-sm">
                    {order.name}
                  </p>
                  <span className="text-xs text-gray-400 dark:text-zinc-500">Size: {order.size}</span>
                </div>
              </div>

              {/* Right Side Arrow */}
              <div className="text-gray-400 group-hover:text-gray-600 dark:group-hover:text-gray-200 transition-colors">
                <RightOutlined className="text-sm" />
              </div>
            </div>
          ))}
        </div>

        {/* Empty State Footer */}
        <div className="mt-12 text-center border-t border-gray-200 dark:border-zinc-800 pt-8">
          <p className="text-gray-400 text-sm">No more orders to show</p>
        </div>

      </div>
    </div>
  );
};

export default Orders;