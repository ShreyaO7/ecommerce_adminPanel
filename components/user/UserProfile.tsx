'use client'

import React, { useState } from 'react';
import { 
  UserOutlined, 
  ShoppingOutlined, 
  PercentageOutlined, 
  WalletOutlined, 
  HeartOutlined, 
  LogoutOutlined,
  DownOutlined,
  UpOutlined,
  HomeOutlined
} from '@ant-design/icons';
import Link from 'next/link';
import { signOut } from 'next-auth/react';

const UserDropdown = ({ userName = "Shreya" }) => {
  const [isOpen, setIsOpen] = useState(false);

  // Theme Colors Constants
  const colors = {
    primaryBlue: '#2874f0',
    accentOrange: '#ff7a00',
    lightBlueBg: '#f0f5ff'
  };

  const logout=async()=>{
    await signOut();
  }

  const menuItems = [
    { label: 'Home', icon: <HomeOutlined />, href: '/user/home'},
    { label: 'My Profile', icon: <UserOutlined />, href: '/user/profile'},
    { label: 'Orders', icon: <ShoppingOutlined />, href: '/user/orders' },
    { label: 'Wishlist', icon: <HeartOutlined />, href: '/user/wishlist'},
    { label: 'Coupons', icon: <PercentageOutlined />, href: '#' },
    { label: 'Saved Cards', icon: <WalletOutlined />, href: '#' },
  {
  key: 'logout',
  label: 'Logout',
  icon: <LogoutOutlined />,
  onClick: logout, 
   borderTop: true }
  ];

  return (
    <div 
      className="relative bg-white dark:bg-zinc-900 text-black dark:text-white "  
      onMouseEnter={() => setIsOpen(true)} 
      onMouseLeave={() => setIsOpen(false)}
    >
      {/* Trigger Button */}
      <div 
        className={`flex items-center gap-2 cursor-pointer transition-all duration-300 
          p-3 rounded-t-md
          ${isOpen ? 'bg-[#2874f0]' : 'hover:bg-[#2874f0] group'}`}
      >
        <div className={`rounded-full p-1.5 flex items-center justify-center transition-colors 
          ${isOpen ? 'bg-white/20' : 'bg-gray-200 group-hover:bg-white/20'}`}
        >
          <UserOutlined className={`text-xl transition-colors 
            ${isOpen ? 'text-white' : 'text-gray-600 group-hover:text-white'}`} 
          />
        </div>
        
        <span className={`font-semibold text-sm transition-colors 
          ${isOpen ? 'text-white' : 'text-gray-700 group-hover:text-white'}`}
        >
          {userName}
        </span>

        {isOpen ? (
          <UpOutlined className="text-[10px] text-white animate-fadeIn" />
        ) : (
          <DownOutlined className="text-[10px] text-gray-500 group-hover:text-white" />
        )}
      </div>

      {/* Dropdown Card */}
      {isOpen && (
        <div className="absolute top-[calc(100%-2px)] right-0 w-64 bg-white shadow-2xl border border-gray-100 z-[10000] rounded-b-md rounded-tl-md overflow-hidden">
          <div className="py-2">
            <div className="px-4 py-2 font-bold text-[#2874f0] border-b border-gray-50 mb-1 text-base flex justify-between items-center">
              Your Account
              <div className="h-1.5 w-1.5 rounded-full bg-[#ff7a00]"></div> {/* Orange Accent Dot */}
            </div>
            
         {menuItems.map((item, index) => (
  item.href ? (
    <Link
      key={index}
      href={item.href}
      className={`flex items-center gap-4 px-4 py-3 hover:bg-[#f0f5ff] transition-colors group/item
        ${item.borderTop ? 'border-t border-gray-100 mt-2' : ''}`}
    >
      <span className="text-[#2874f0] group-hover/item:text-[#ff7a00] text-lg flex items-center transition-colors">
        {item.icon}
      </span>
      <span className="text-gray-700 group-hover/item:text-[#2874f0] text-sm font-medium transition-colors">
        {item.label}
      </span>
    </Link>
  ) : (
    <div
      key={index}
      onClick={item.onClick}
      className={`flex items-center gap-4 px-4 py-3 hover:bg-[#f0f5ff] cursor-pointer transition-colors group/item
        ${item.borderTop ? 'border-t border-gray-100 mt-2' : ''}`}
    >
      <span className="text-[#2874f0] group-hover/item:text-[#ff7a00] text-lg flex items-center transition-colors">
        {item.icon}
      </span>
      <span className="text-gray-700 group-hover/item:text-[#2874f0] text-sm font-medium transition-colors">
        {item.label}
      </span>
    </div>
  )
))}
          </div>
          
          {/* Subtle Orange Bottom Bar for Theme consistency */}
          <div className="h-1 w-full bg-[#ff7a00]"></div>
        </div>
      )}
    </div>
  );
};

export default UserDropdown;