


'use client'
import React, { useState } from 'react'
import { StarFilled, HeartOutlined, TruckOutlined, TagOutlined, LoadingOutlined, ShoppingCartOutlined } from '@ant-design/icons'
import { message, Divider, Spin } from 'antd'
import useSWR from 'swr'
import fetcher from '@/app/lib/fetcher'

const Slug = ({ params }: { params: { id: string }}) => {
  const { id } = params; // URL se ID nikaalna
  const [selectedSize, setSelectedSize] = useState<string | null>(null)

  // 1. Dynamic Data Fetching (Using SWR)
  const { data: product, error, isLoading } = useSWR(`/api/user/product/${id}`, fetcher);

  const handleAddToBag = () => {
    if (!selectedSize) {
      return message.warning("Please select a size first!");
    }
    // Aapka add to cart logic yahan aayega
    message.success(`${product?.title} added to bag!`);
  }

  console.log(product);
  // Loading State
  if (isLoading) return (
    <div className="h-screen flex items-center justify-center bg-white dark:bg-zinc-950">
      <Spin indicator={<LoadingOutlined style={{ fontSize: 40, color: '#ff3f6c' }} spin />} />
    </div>
  );

  // Error State
  if (error || !product) return (
    <div className="h-screen flex items-center justify-center dark:text-white bg-white dark:bg-zinc-950">
      Product not found!
    </div>
  );

  return (
    <div className="min-h-screen bg-white dark:bg-zinc-950 transition-colors duration-300">
      <div className="max-w-[1300px] mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-10">
          
          {/* --- LEFT: IMAGE SECTION (Dynamic) --- */}
          <div className="lg:w-[60%] grid grid-cols-1 md:grid-cols-2 gap-3">
            {/* Agar multiple images hain toh map karein, varna single image dikhayein */}
            <div className="overflow-hidden bg-gray-50 dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 col-span-1 md:col-span-2">
              <img 
                src={`/${product.image}`} 
                alt={product.title} 
                className="w-full h-auto object-contain max-h-[700px]" 
              />
            </div>
            {/* Mapping placeholders for other grid slots to keep Myntra look */}
            {[1, 2].map((i) => (
              <div key={i} className="hidden md:block overflow-hidden bg-gray-50 dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800">
                 <img src={`/${product.image}`} className="w-full h-full object-cover opacity-50" alt="view" />
              </div>
            ))}
          </div>

          {/* --- RIGHT: PRODUCT INFO (Dynamic) --- */}
          <div className="lg:w-[40%] space-y-4 sticky top-10 h-fit">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white uppercase tracking-wider">
                {product.category || "Brand Name"} 
              </h1>
              <p className="text-xl text-gray-500 dark:text-zinc-400 mt-1">
                {product.title}
              </p>
            </div>

            {/* Ratings */}
            <div className="flex items-center gap-3 border border-gray-200 dark:border-zinc-800 w-fit px-3 py-1 rounded-sm">
              <div className="flex items-center gap-1 font-bold text-gray-800 dark:text-white">
                4.4 <StarFilled className="text-green-600 text-xs" />
              </div>
              <div className="h-4 w-[1px] bg-gray-300 dark:bg-zinc-700"></div>
              <div className="text-gray-500 text-sm font-medium">1.2k Ratings</div>
            </div>

            <Divider className="dark:border-zinc-800 my-4" />

            {/* Price (Dynamic) */}
            <div className="flex items-center gap-3">
              <span className="text-2xl font-bold text-gray-900 dark:text-white">Rs. {product.price}</span>
              <span className="text-xl text-gray-400 line-through">Rs. {Math.round(product.price * 1.3)}</span>
              <span className="text-xl font-bold text-[#ff905a]">(30% OFF)</span>
            </div>
            <p className="text-green-600 font-bold text-sm uppercase">Best Price with Coupon</p>

            {/* Size Selection (Static for now as most DBs don't have it) */}
            <div className="pt-6">
              <h3 className="font-bold text-gray-900 dark:text-white uppercase text-sm mb-4">Select Size</h3>
              <div className="flex flex-wrap gap-3">
                {["S", "M", "L", "XL"].map(size => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`w-12 h-12 rounded-full border text-sm font-bold transition-all flex items-center justify-center
                      ${selectedSize === size 
                        ? 'border-[#ff3f6c] text-[#ff3f6c] bg-[#ff3f6c]/5' 
                        : 'border-gray-300 dark:border-zinc-700 dark:text-white hover:border-[#ff3f6c]'
                      }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Buttons */}
            <div className="flex gap-4 pt-8">
              <button 
                onClick={handleAddToBag}
                className="flex-1 h-14 bg-[#ff3f6c] text-white font-bold rounded flex items-center justify-center gap-3 hover:bg-[#e63962] transition-colors shadow-lg active:scale-95"
              >
                <ShoppingCartOutlined className="text-xl" /> ADD TO BAG
              </button>
              <button className="flex-1 h-14 border border-gray-300 dark:border-zinc-700 dark:text-white font-bold rounded flex items-center justify-center gap-3 hover:border-black dark:hover:border-white transition-all">
                <HeartOutlined className="text-xl" /> WISHLIST
              </button>
            </div>

            <Divider className="dark:border-zinc-800 my-6" />

            {/* Delivery Details */}
            <div className="space-y-4">
              <div className="flex items-center gap-3 font-bold text-gray-900 dark:text-white uppercase text-sm">
                <TruckOutlined className="text-xl" /> Delivery Options
              </div>
              <div className="text-gray-600 dark:text-zinc-400 text-sm">
                100% Original Products <br />
                Pay on delivery is available <br />
                Easy 14 days returns and exchanges
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  )
}

export default Slug;
