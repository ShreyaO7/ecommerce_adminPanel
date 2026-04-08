'use client'

import { useState } from "react";


const Notification = () => {
  const [activeTab, setActiveTab] = useState('All');

  const notifications = [
    {
      id: 1,
      type: 'Orders',
      title: 'Order Delivered 📦',
      description: 'Your style has arrived! Order #402-9921 was delivered today.',
      time: '10m ago',
      isRead: false,
      icon: '✅',
      accent: 'blue' // Blue theme for Orders
    },
    {
      id: 2,
      type: 'Offers',
      title: 'Flash Sale: 60% OFF',
      description: 'The Winter Collection is now at its lowest price. Only for the next 3 hours!',
      time: '2h ago',
      isRead: false,
      icon: '🔥',
      accent: 'orange' // Orange theme for Offers
    },
    {
      id: 3,
      type: 'Updates',
      title: 'Wallet Updated',
      description: '₹500 Cashback has been credited to your Myntra Credit.',
      time: 'Yesterday',
      isRead: true,
      icon: '💰',
      accent: 'zinc'
    },
    {
      id: 4,
      type: 'Orders',
      title: 'Out for Delivery',
      description: 'Our delivery partner is on the way with your recent purchase.',
      time: '3h ago',
      isRead: false,
      icon: '🚚',
      accent: 'blue'
    }
  ];

  // Filtering Logic
  const filteredNotifications = activeTab === 'All' 
    ? notifications 
    : notifications.filter(item => item.type === activeTab);

  // Theme Helper
  const getThemeClasses = (accent: string, isRead: boolean) => {
    if (isRead) return 'border-transparent opacity-70';
    if (accent === 'orange') return 'border-orange-500 bg-white dark:bg-zinc-800 shadow-sm';
    if (accent === 'blue') return 'border-blue-500 bg-white dark:bg-zinc-800 shadow-sm';
    return 'border-rose-500 bg-white dark:bg-zinc-800 shadow-sm';
  };

  return (
    <div className="min-h-screen bg-[#f1f3f6] dark:bg-zinc-900 text-zinc-800 dark:text-zinc-100 transition-colors duration-300">
      
      {/* Top Navigation Bar */}
      <header className="sticky top-0 z-20 bg-white dark:bg-zinc-800 border-b border-zinc-200 dark:border-zinc-700 px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button className="p-1 hover:bg-zinc-100 dark:hover:bg-zinc-700 rounded-full transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
          </button>
          <h1 className="text-xl font-bold tracking-tight">Notifications</h1>
        </div>
        <button className="text-sm font-semibold text-rose-500">Mark all as read</button>
      </header>

      {/* Category Tabs */}
      <div className="flex gap-3 p-4 overflow-x-auto no-scrollbar scroll-smooth sticky top-[65px] bg-[#f1f3f6]/80 dark:bg-zinc-900/80 backdrop-blur-md z-10">
        {['All', 'Orders', 'Offers', 'Updates'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-6 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-200 border ${
              activeTab === tab 
                ? 'bg-zinc-800 dark:bg-white text-white dark:text-zinc-900 border-transparent shadow-lg scale-105' 
                : 'bg-white dark:bg-zinc-800 border-zinc-200 dark:border-zinc-700 text-zinc-500'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Notification List */}
      <main className="pb-10">
        <div className="space-y-[1px] md:space-y-3 md:px-4">
          {filteredNotifications.length > 0 ? (
            filteredNotifications.map((item) => (
              <div 
                key={item.id}
                className={`
                  relative group flex gap-4 p-4 border-l-4 transition-all duration-300
                  ${getThemeClasses(item.accent, item.isRead)}
                  md:rounded-lg
                `}
              >
                {/* Dynamic Icon Theme */}
                <div className={`
                  h-12 w-12 rounded-2xl flex items-center justify-center text-xl shrink-0 transition-transform group-hover:scale-110
                  ${item.accent === 'orange' ? 'bg-orange-50 dark:bg-orange-900/20' : 
                    item.accent === 'blue' ? 'bg-blue-50 dark:bg-blue-900/20' : 
                    'bg-zinc-100 dark:bg-zinc-700'}
                `}>
                  {item.icon}
                </div>

                {/* Content */}
                <div className="flex-1">
                  <div className="flex justify-between items-start gap-2">
                    <h3 className={`text-sm tracking-tight ${item.isRead ? 'font-medium' : 'font-bold'}`}>
                      {item.title}
                    </h3>
                    <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">
                      {item.time}
                    </span>
                  </div>
                  <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1 leading-snug max-w-[90%]">
                    {item.description}
                  </p>
                  
                  {!item.isRead && (
                    <div className="mt-3 flex gap-4">
                      <button className={`text-[11px] font-extrabold uppercase tracking-wider ${
                        item.accent === 'orange' ? 'text-orange-500' : 
                        item.accent === 'blue' ? 'text-blue-500' : 'text-rose-500'
                      }`}>
                        Track Update
                      </button>
                      <button className="text-[11px] font-extrabold text-zinc-400 uppercase tracking-wider">Dismiss</button>
                    </div>
                  )}
                </div>

                {/* Status Dot */}
                {!item.isRead && (
                  <div className={`absolute top-4 right-4 h-2 w-2 rounded-full animate-pulse ${
                    item.accent === 'orange' ? 'bg-orange-500' : 
                    item.accent === 'blue' ? 'bg-blue-500' : 'bg-rose-500'
                  }`} />
                )}
              </div>
            ))
          ) : (
            /* Empty State */
            <div className="flex flex-col items-center justify-center py-20 text-center px-10">
              <div className="text-5xl mb-4">📭</div>
              <h2 className="text-lg font-bold">No {activeTab} yet</h2>
              <p className="text-zinc-500 text-sm">When you receive {activeTab.toLowerCase()}, they will appear here.</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Notification;