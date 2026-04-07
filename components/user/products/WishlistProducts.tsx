'use client'
import { CloseOutlined, ShoppingOutlined } from '@ant-design/icons';
import { useParams } from 'next/navigation';

const MyntraWishlist = () => {
  const {id}= useParams();
  console.log("id",id);
  // Sample Data
  const wishlistItems = [
    {
      id: 1,
      brand: "Roadster",
      name: "Men Cotton Pure Cotton T-shirt",
      price: 499,
      mrp: 999,
      discount: "(50% OFF)",
      image: "https://bit.ly/3PJL7X8" // Placeholder image
    },
    {
      id: 2,
      brand: "H&M",
      name: "Regular Fit Sweatshirt",
      price: 1299,
      mrp: 2499,
      discount: "(48% OFF)",
      image: "https://bit.ly/3PJL7X8"
    },
    // Aap aur items add kar sakte hain...
  ];

  return (
    <div className="min-h-screen bg-[#f1f3f6] dark:bg-zinc-950 p-4 md:p-8 transition-colors duration-300">
      <div className="max-w-7xl mx-auto">
        
        {/* Header with Total Count */}
        <div className="mb-8 flex items-baseline gap-2">
          <h1 className="text-xl font-bold text-gray-800 dark:text-white">My Wishlist</h1>
          <span className="text-gray-500 dark:text-zinc-400 font-medium text-lg">
            {wishlistItems.length} Items
          </span>
        </div>

        {/* Wishlist Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
          {wishlistItems.map((item) => (
            <div 
              key={item.id} 
              className="bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-sm overflow-hidden group relative flex flex-col h-full"
            >
              {/* Close/Remove Icon */}
              <button className="absolute top-2 right-2 z-10 w-7 h-7 flex items-center justify-center bg-white/80 dark:bg-zinc-800/80 rounded-full border border-gray-200 dark:border-zinc-700 hover:bg-white dark:hover:bg-zinc-700 transition-all">
                <CloseOutlined className="text-xs text-gray-600 dark:text-zinc-300" />
              </button>

              {/* Product Image */}
              <div className="relative aspect-[3/4] overflow-hidden">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Product Info */}
              <div className="p-3 flex-grow border-b border-gray-100 dark:border-zinc-800 text-center">
                <h3 className="font-bold text-gray-900 dark:text-white truncate uppercase text-sm tracking-wide">
                  {item.brand}
                </h3>
                <p className="text-gray-500 dark:text-zinc-400 text-xs truncate mt-0.5">
                  {item.name}
                </p>
                
                <div className="mt-2 flex items-center justify-center gap-1.5 flex-wrap">
                  <span className="font-bold text-gray-900 dark:text-white text-sm">Rs. {item.price}</span>
                  <span className="text-gray-400 line-through text-[11px]">Rs. {item.mrp}</span>
                  <span className="text-orange-500 font-bold text-[11px] uppercase">{item.discount}</span>
                </div>
              </div>

              {/* MOVE TO BAG BUTTON (Myntra Signature) */}
              <button className="w-full py-3 bg-white dark:bg-zinc-900 text-[#ff3f6c] dark:text-[#ff527b] font-bold text-sm border-t border-gray-100 dark:border-zinc-800 hover:bg-[#ff3f6c] hover:text-white dark:hover:bg-[#ff527b] dark:hover:text-white transition-colors duration-200 flex items-center justify-center gap-2">
                <ShoppingOutlined className="text-lg" />
                MOVE TO BAG
              </button>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default MyntraWishlist;