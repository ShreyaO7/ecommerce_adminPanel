'use client'

import { useState, useEffect } from 'react';

import { Skeleton, Empty, Carousel } from 'antd'
import { HeartOutlined, ShoppingCartOutlined, StarFilled, LeftOutlined, RightOutlined } from '@ant-design/icons'

import { useRouter } from "next/navigation"
import priceCalculate from '@/app/lib/price-calculate';

// Custom Arrow Components for the Slider
const Arrow = ({ type, onClick }: { type: 'next' | 'prev', onClick?: () => void }) => (
  <button
    onClick={onClick}
    className={`absolute top-1/2 -translate-y-1/2 z-10 bg-white shadow-md border border-gray-200 p-3 rounded-full hover:bg-gray-50 transition-all
      ${type === 'next' ? '-right-5' : '-left-5'}`}
  >
    {type === 'next' ? <RightOutlined /> : <LeftOutlined />}
  </button>
);

const PublicProducts = ({ data }: { data: any }) => {
  const [mounted, setMounted] = useState(false);

  // Ye sirf client side par chalega
  useEffect(() => {
    setMounted(true);
  }, []);
  // Jab tak mount na ho, kuch simple dikhayein ya null
  if (!mounted) {
    return <div className="px-12 py-8">Loading...</div>;
  }
  console.log('received data:', data);

  const router = useRouter()
  // const { data, isLoading, error } = useSWR(`/api/user/product?page=1&limit=10`, fetcher);
const productList = data?.products || data || [];
  // Loading State
  // if (isLoading) {
  //   return (
  //     <div className="px-12 py-8 grid grid-cols-4 gap-6 bg-[#f1f3f6] dark:bg-zinc-900">
  //       {[1, 2, 3, 4].map((i) => <Skeleton.Button key={i} active style={{ width: '100%', height: 300 }} />)}
  //     </div>
  //   )
  // }

  return (
    <div className="px-12 py-8 bg-[#f1f3f6] dark:bg-zinc-900 min-h-screen">
      
      <div className="flex justify-between items-center mb-8 bg-white dark:bg-zinc-800 p-4 rounded shadow-sm">
        <h2 className="text-xl font-bold text-gray-800 dark:text-white flex items-center gap-2">
          Trending Now <span className="h-2 w-2 rounded-full bg-[#ff7a00] animate-pulse"></span>
        </h2>
        <button className="bg-[#2874f0] text-white px-4 py-1.5 text-sm font-bold rounded shadow-sm hover:bg-blue-600"
        
          onClick={() => router.push('/user/view-all-products')}>
          VIEW ALL
        </button>
      </div>

      {data?.products?.length > 0 ? (
        <div className="relative group">
          <Carousel 
            autoplay 
            autoplaySpeed={2000} 
            slidesToShow={3} 
            dots={false}
            arrows
            prevArrow={<Arrow type="prev" />}
            nextArrow={<Arrow type="next" />}
            responsive={[
              { breakpoint: 1024, settings: { slidesToShow: 3 } },
              { breakpoint: 768, settings: { slidesToShow: 2 } },
              { breakpoint: 480, settings: { slidesToShow: 1 } }
            ]}
          >
              {productList.slice(0, 5).map((item: any) => (
              <div key={item._id} className="px-2"
               
              
              > 
          
                <div 
                  className="bg-white dark:bg-zinc-800 border border-gray-100 dark:border-zinc-700 rounded-sm p-4 hover:shadow-xl transition-all group cursor-pointer 
                  aspect-square flex flex-col justify-between" // ASPECT-SQUARE makes H and W equal
                  onClick={() => router.push(`/user/view-all-products/${item._id}`)}
                >
                  <div className="flex flex-col h-full">
                    {/* Square Image Container */}
                    <div className="relative flex-grow flex items-center justify-center overflow-hidden mb-4 bg-gray-50 dark:bg-zinc-700 rounded">
                      <img 
                        src={`/${item.image}`} 
                        alt={item.title} 
                        className="max-h-full max-w-full object-contain group-hover:scale-110 transition-transform duration-300"
                      />
                      <div className="absolute top-2 right-2 text-[#ff7a00] bg-white rounded-full p-2 shadow-sm hover:bg-[#ff7a00] hover:text-white">
                        <HeartOutlined />
                      </div>
                    </div>

                    {/* Product Info */}
                    <div className="text-center">
                      <h3 className="font-medium text-sm text-gray-800 dark:text-gray-100 line-clamp-1">
                        {item.title}
                      </h3>
                      
                      {/* Rating */}
                      {/* <div className="flex items-center justify-center gap-1 mt-1">
                        <span className="bg-green-600 text-white text-[10px] px-1.5 py-0.5 rounded flex items-center gap-0.5 font-bold">
                          4.2 <StarFilled className="text-[8px]" />
                        </span>
                        <span className="text-gray-400 text-xs">(2,345)</span>
                      </div> */}

                      {/* Pricing */}
                      <div className="flex flex-col items-center mt-2">
                        <span className="text-lg font-bold text-gray-900 dark:text-white">₹{priceCalculate(item.price, item.discount)}</span>
                        {item.discount > 0 && (
                          <div className="flex gap-2 items-center">
                            <del><span className="text-xs text-gray-400">₹{item.price}</span></del>
                            <span className="text-xs font-bold text-green-600">{item.discount}% OFF</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </Carousel>
        </div>
      ) : (
        <div className="bg-white p-20 rounded-xl text-center"><Empty /></div>
      )}
    </div>
  )
}

export default PublicProducts;