'use client'

import React, { useState } from 'react'
import { Checkbox, Slider, Rate, Breadcrumb, Empty, Select, message } from 'antd'
import { FilterOutlined, ShoppingCartOutlined, StarFilled, HeartOutlined } from '@ant-design/icons'
import useSWR from 'swr'
import fetcher from '@/app/lib/fetcher'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import priceCalculate from '@/app/lib/price-calculate'
// import { addToCartClient } from '@/app/lib/client-add-to-cart'

const ViewAllProducts = () => {
  const [priceRange, setPriceRange] = useState([0, 50000]);
  const router = useRouter();
  
  // Products fetching (Limit hata diya hai taaki sab dikhein)
  const { data, isLoading } = useSWR(`/api/user/product?page=1&limit=20`, fetcher);

  // 1. Toast & Add to Cart Logic
  const handleAddToCart = (e:any) => {
    e.stopPropagation(); // Card ke click event ko rokne ke liye
    // Yahan aap cart api call kar sakte ho
    message.success({
      content: 'Your product has been added to cart!',
      style: { marginTop: '10vh' },
    });
  };

  return (
    <div className="bg-[#f1f3f6] dark:bg-zinc-950 min-h-screen pb-10">
      {/* Breadcrumb Section */}
      {/* <div className="px-4 py-3 bg-white dark:bg-zinc-900 shadow-sm mb-2">
        <Breadcrumb items={[{ title: 'Home' }, { title: 'All Products' }]} className="dark:text-gray-400" />
      </div> */}

      <div className="max-w-[1600px] mx-auto flex flex-col md:flex-row my-4 gap-2 px-2">
        
        {/* --- LEFT SIDEBAR: FILTERS --- */}
        <div className="w-full md:w-72 bg-white dark:bg-zinc-900 shadow-sm h-fit sticky top-2 rounded-sm">
          <div className="p-4 border-b border-gray-100 dark:border-zinc-800 flex justify-between items-center">
            <h2 className="font-bold text-lg dark:text-white flex items-center gap-2">
              <FilterOutlined className="text-sm" /> Filters
            </h2>
            <button className="text-[#2874f0] text-xs font-bold uppercase">Clear All</button>
          </div>

          <div className="p-4 space-y-6">
            {/* Price Filter */}
            <div>
              <p className="text-sm font-bold mb-4 uppercase dark:text-gray-300">Price Range</p>
              <Slider 
                range 
                defaultValue={[0, 50000]} 
                max={100000} 
                onChange={(val) => setPriceRange(val)}
                trackStyle={[{ backgroundColor: '#2874f0' }]}
                handleStyle={[{ borderColor: '#2874f0' }, { borderColor: '#2874f0' }]}
              />
              <div className="flex justify-between mt-2 text-xs font-medium dark:text-gray-400">
                <span>Min: ₹{priceRange[0]}</span>
                <span>Max: ₹{priceRange[1]}</span>
              </div>
            </div>

            {/* Category Filter */}
            <div className="pt-4 border-t border-gray-100 dark:border-zinc-800">
              <p className="text-sm font-bold mb-3 uppercase dark:text-gray-300">Category</p>
              <div className="flex flex-col gap-2">
                {['Electronics', 'Fashion', 'Home Decor', 'Appliances'].map(cat => (
                  <Checkbox key={cat} className="dark:text-gray-400">{cat}</Checkbox>
                ))}
              </div>
            </div>

            {/* Customer Ratings */}
            <div className="pt-4 border-t border-gray-100 dark:border-zinc-800">
              <p className="text-sm font-bold mb-3 uppercase dark:text-gray-300">Customer Ratings</p>
              {[4, 3, 2].map(star => (
                <div key={star} className="flex items-center gap-2 mb-1 cursor-pointer hover:text-[#2874f0]">
                  <Checkbox /> <span className="text-sm dark:text-gray-400">{star}★ & above</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* --- RIGHT SIDE: PRODUCT LIST --- */}
        <div className="flex-1 bg-white dark:bg-zinc-900 shadow-sm rounded-sm p-4">
          {/* Sorting Header */}
          <div className="flex justify-between items-center border-b border-gray-100 dark:border-zinc-800 pb-4 mb-4">
            <h1 className="text-md font-bold dark:text-white">
              Showing Results <span className="text-gray-400 font-normal text-sm">({data?.products?.length || 0} products)</span>
            </h1>
            <div className="flex items-center gap-4">
              <span className="text-sm font-bold dark:text-gray-400">Sort By:</span>
              <div className="flex gap-4 text-sm font-medium text-gray-500">
                {['Popularity', 'Price -- Low to High', 'Newest First'].map(sort => (
                  <button key={sort} className="hover:text-[#2874f0] cursor-pointer hidden lg:block">{sort}</button>
                ))}
              </div>
            </div>
          </div>

          {/* Products Grid */}
          {!isLoading && data?.products?.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-y-8 gap-x-4">
              {data.products.map((item: any) => (
                <div 
                  key={item._id} 
                  onClick={() => router.push(`/user/view-all-products/${item._id}`)}
                  className="group relative flex flex-col p-2 hover:shadow-2xl transition-shadow cursor-pointer border border-transparent hover:border-gray-100 dark:hover:border-zinc-800"
                >
                  {/* Wishlist Icon */}
                  <div className="absolute top-4 right-4 z-10 text-gray-300 hover:text-red-500 transition-colors">
                    <HeartOutlined className="text-lg" 
                       onClick={() => router.push(`/user/wishlist/${item._id}`)}
                    />
                  </div>

                  {/* Image Area */}
                  <div className="h-64 w-full flex items-center justify-center overflow-hidden mb-3">
                    <img 
                      src={`/${item.image}`} 
                      className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-500" 
                      alt={item.title}
                    />
                  </div>

                  {/* Details Area */}
                  <div className="space-y-1">
                    <h3 className="text-sm font-medium text-gray-900 dark:text-gray-100 line-clamp-2 group-hover:text-[#2874f0]">
                      {item.title}
                    </h3>
                    
                    {/* Rating & Count */}
                    {/* <div className="flex items-center gap-2">
                      <span className="bg-green-700 text-white text-[11px] px-1.5 py-0.5 rounded flex items-center gap-0.5 font-bold">
                        4.4 <StarFilled className="text-[9px]" />
                      </span>
                      <span className="text-gray-400 text-xs font-bold">(1,240)</span>
                    </div> */}

                    {/* Price & Discount */}
                    <div className="flex items-center gap-2 pt-1">
                      <span className="text-lg font-bold text-gray-900 dark:text-white">₹{priceCalculate(item.price, item.discount)}</span>
                     <del><span className="text-sm text-gray-400">₹{item.price}</span></del>
                      <span className="text-xs font-bold text-rose-400">{item.discount}% off</span>
                    </div>

                    {/* Blue & Orange Buttons (Only visible on hover to keep it clean) */}
                    <div className="pt-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="flex-1 bg-[#ff7a00] text-white py-2 text-xs font-bold rounded-sm uppercase"
                         onClick={() => router.push(`/user/view-all-products/${item._id}`)}
                      >
                        Buy Now
                      </button>
                      {/* <Link href={`/user/add-to-cart/${item._id}`}> */}
                      <button 
                      type="button"
                      className="p-2 bg-[#2874f0] text-white rounded-sm"
              
                      >
                        <ShoppingCartOutlined />
                      </button>
                      
                      {/* </Link> */}

                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="py-20 flex justify-center w-full"><Empty description="No products found" /></div>
          )}
        </div>
      </div>
    </div>
  )
}

export default ViewAllProducts;