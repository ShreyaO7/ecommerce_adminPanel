'use client'

import React from 'react';
import { Carousel } from 'antd';
import { LeftOutlined, RightOutlined } from '@ant-design/icons';

const CustomArrow = ({ type, onClick }: { type: 'next' | 'prev', onClick?: () => void }) => (
  <div
    onClick={onClick}
    className={`absolute top-1/2 -translate-y-1/2 z-20 bg-white shadow-md cursor-pointer 
      h-20 w-10 flex items-center justify-center transition-all opacity-0 group-hover:opacity-100
      ${type === 'next' ? 'right-0 rounded-l-md' : 'left-0 rounded-r-md'}`}
  >
    {type === 'next' ? <RightOutlined className="text-gray-800" /> : <LeftOutlined className="text-gray-800" />}
  </div>
);

const PublicBanner: React.FC = () => {
  // Maine yahan direct reliable placeholder links dale hain jo load honge hi honge
  // Aap baad mein inki jagah apni images /public folder mein rakh kar path change kar dena
  const bannerImages = [
    "https://img.freepik.com/free-vector/horizontal-sale-banner-template_23-2148897328.jpg",
    "https://img.freepik.com/free-vector/flat-sale-banner-with-photo-template_23-2149026954.jpg",
    "https://img.freepik.com/free-vector/shopping-day-sale-banner-template_23-2148671031.jpg"
  ];

  return (
    <div className="relative z-0 w-full bg-[#f1f3f6] py-3 dark:bg-zinc-900 text-black dark:text-white">
      <div className="relative group mx-4 shadow-sm">
        <Carousel 
          autoplay 
          draggable
          speed={300}
          dots={{ className: "flipkart-dots" }}
          arrows
          prevArrow={<CustomArrow type="prev" />}
          nextArrow={<CustomArrow type="next" />}
        >
          {bannerImages.map((img, index) => (
            <div key={index} className="outline-none">
              <div className="h-[220px] md:h-[300px] lg:h-[340px] w-full bg-gray-200">
                <img 
                  src={img} 
                  alt={`Promotion ${index}`} 
                  className="w-full h-full object-cover"
                  // Error handling agar image load na ho
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = "https://via.placeholder.com/1600x400?text=Offer+Banner";
                  }}
                />
              </div>
            </div>
          ))}
        </Carousel>

        <style jsx global>{`
          .flipkart-dots {
            bottom: 12px !important;
          }
          .flipkart-dots li button {
            background: #fff !important;
            height: 6px !important;
            width: 6px !important;
            border-radius: 50% !important;
            opacity: 0.6;
          }
          .flipkart-dots li.slick-active {
            width: 20px !important;
          }
          .flipkart-dots li.slick-active button {
            background: #fff !important;
            width: 20px !important;
            border-radius: 10px !important;
            opacity: 1;
          }
          .ant-carousel .slick-prev, .ant-carousel .slick-next {
            display: none !important; /* Ant default arrows hide karne ke liye */
          }
        `}</style>
      </div>
    </div>
  );
};

export default PublicBanner;