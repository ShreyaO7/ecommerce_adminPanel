'use client'
import React from 'react'
import { Button, Form, Input, Skeleton } from 'antd'
import { HeartFilled, HeartOutlined, SearchOutlined } from '@ant-design/icons'

const products = [
  {
    id: 1,
    name: "Wireless Headphones",
    price: 2999,
    oldPrice: 3699,
    rating: 4,
    reviews: 120,
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9"
  },
  {
    id: 2,
    name: "Smart Watch",
    price: 4999,
    oldPrice: 5999,
    rating: 5,
    reviews: 85,
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9"
  },
  {
    id: 3,
    name: "Bluetooth Speaker",
    price: 1999,
    oldPrice: 2499,
    rating: 4,
    reviews: 60,
   image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9"
  },
  {
    id: 4,
    name: "Gaming Mouse",
    price: 1499,
    oldPrice: 1999,
    rating: 4,
    reviews: 40,
    image: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7"
  }
];
const Products = () => {
  // const onSearch = (value: string) => console.log(value);
   

  // const toggleWishlist = (id:any) => {
  //   setWishlist((prev) =>
  //     prev.includes(id)
  //       ? prev.filter((item) => item !== id)
  //       : [...prev, id]
  //   );
  // };
  return (
    // <div className='flex flex-col gap-8'>
    //   <Skeleton
    //    active />
    //    <div>
    //    <Form>
    //     <Form.Item name='search' rules={[{ required: true }]}>
    //       <Input size='large' placeholder='Search ' suffix={<Button htmlType ='submit' type='text' icon={<SearchOutlined />}/>}  />
    //     </Form.Item>
    //    </Form>
    //    </div>
    // </div>
   <section className="bg-gray-50 ">
      <div className="max-w-7xl mx-auto ">

        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-center mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-800">
            Featured Products
          </h2>
          <button className="mt-4 sm:mt-0 text-green-600 font-semibold hover:underline">
            View All
          </button>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

          {products.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-2xl shadow-sm hover:shadow-lg transition overflow-hidden group"
            >
              {/* Image */}
              <div className="relative">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-300"
                />

                <span className="absolute top-3 left-3 bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                  SALE
                </span>

                  {/* Wishlist UI */}
  {/* <button className="absolute top-3 right-3 bg-white p-2 rounded-full shadow-md hover:bg-red-50 transition">
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={1.8}
      stroke="currentColor"
      className="w-5 h-5 text-gray-600 hover:text-red-500"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733C11.285 4.876 9.623 3.75 7.688 3.75 5.099 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"
      />
    </svg>
  </button> */}
    {/* Wishlist Button */}
<button
  onClick={(e) => e.currentTarget.classList.toggle("active")}
  className="absolute top-3 right-3 bg-white p-2 rounded-full shadow transition hover:scale-110 group"
>
  {/* Outline heart */}
  <HeartOutlined className="text-gray-600 text-lg group-[.active]:hidden" />

  {/* Filled heart */}
  {/* <HeartFilled className="text-red-500 text-lg hidden group-[.active]:block" /> */}
</button>

              </div>

              {/* Content */}
              <div className="p-4">
                <h3 className="text-gray-800 font-semibold text-lg truncate">
                  {product.name}
                </h3>

                {/* Rating */}
                <div className="flex items-center gap-1 text-yellow-400 text-sm mt-1">
                  {"★".repeat(product.rating)}
                  {"☆".repeat(5 - product.rating)}
                  <span className="text-gray-500 text-xs ml-1">
                    ({product.reviews})
                  </span>
                </div>

                {/* Price */}
                <div className="flex items-center gap-2 mt-2">
                  <span className="text-lg font-bold text-gray-900">
                    ₹{product.price}
                  </span>
                  <span className="text-sm line-through text-gray-400">
                    ₹{product.oldPrice}
                  </span>
                </div>

                {/* Buttons */}
                <div className="flex gap-2 mt-4">
                  <button className="flex-1 bg-green-600 text-white py-2  px-2 rounded-xl text-sm font-semibold hover:bg-green-700 transition">
                    Add to Cart
                  </button>
                  <button className="flex-1 border border-green-600 text-green-600 py-2  rounded-xl text-sm font-semibold hover:bg-green-50 transition">
                    View
                  </button>
                </div>
              </div>
            </div>
          ))}

        </div>
      </div>
    </section>


  )
}

export default Products
