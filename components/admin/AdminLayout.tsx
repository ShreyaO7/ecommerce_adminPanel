'use client'

import type { FC } from "react";
import { useState } from "react";
import {
  Avatar,
  Breadcrumb,
  Dropdown,
  Layout,
  Menu,
  Button
} from 'antd';
import {
  AppstoreOutlined,
  BarChartOutlined,
  DollarOutlined,
  LogoutOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  SettingOutlined,
  ShoppingCartOutlined,
  TeamOutlined,
  UserOutlined,
  BellOutlined,
  HomeOutlined,
  GiftOutlined,
  HeartOutlined,
  BookOutlined,
  ProfileOutlined,
  LockOutlined
} from '@ant-design/icons';
import Link from 'next/link';
import Logo from '../shared/Logo';
import type { MenuProps } from 'antd';
import { usePathname } from 'next/navigation';
import ChildrenInterface from '@/interface/children.interface';

import { useRouter } from "next/navigation";

const { Sider, Header, Content } = Layout;

const AdminLayout: FC<ChildrenInterface> = ({ children }) => {
  const router = useRouter();
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  const toggleSidebar = () => setCollapsed(!collapsed);

  const menus = [
    { icon: <HomeOutlined />, label: <Link href="/admin/dashboard">Dashboard</Link>, key: 'dashboard' },
    { icon: <AppstoreOutlined />, label: <Link href="/admin/products">Products</Link>, key: 'products' },
    { icon: <ShoppingCartOutlined />, label: <Link href="/admin/orders">Orders</Link>, key: 'orders' },
    { icon: <TeamOutlined />, label: <Link href="/admin/users"> Customers</Link>, key: 'users' },
    { icon: < GiftOutlined  />, label: <Link href="/admin/coupons">Coupon & Rewards</Link>, key: 'coupon' },
    { icon: <DollarOutlined />, label: <Link href="/admin/payments">Payments</Link>, key: 'payments' },
    { icon: <BarChartOutlined />, label: <Link href="/admin/reports">Reports</Link>, key: 'reports' },
    // { icon: <SettingOutlined />, label: <Link href="/admin/settings">Settings</Link>, key: 'settings' },
  ];

  // const accountMenuItems: MenuProps['items'] = [
  //   { icon: <UserOutlined />, key: 'profile', label: 'Shreya Ojha' },

  
  //   { icon: <SettingOutlined />, key: 'settings', label: 'Settings' },
 
  //   { icon: <LogoutOutlined />, key: 'logout', label: 'Logout', danger: true },
  // ];

  const getBreadcrumbs = (path: string) => {
    const paths = path.split('/').filter(Boolean);
    return paths.map((item, index) => ({
      title: item.charAt(0).toUpperCase() + item.slice(1),
      href: '/' + paths.slice(0, index + 1).join('/'),
    }));
  };
 const goToLegalPage = () => {
  router.push("/admin/legalPages");
};

  const sidebarWidth = collapsed ? 80 : 250;

  return (
    <Layout className="min-h-screen">
      {/* FIXED SIDEBAR */}
      <Sider
        width={250}
        collapsible
        collapsed={collapsed}
        trigger={null}
        theme="light"
        className="hidden md:block border-r border-gray-100"
        style={{
          overflow: 'auto',
          height: '100vh',
          position: 'fixed',
          left: 0,
          top: 0,
          bottom: 0,
          zIndex: 1001,
        }}
      >
        {/* LOGO CONTAINER - FIXED POSITIONING */}
        <div className="flex items-center justify-center py-4 px-2 border-b border-gray-50">
          <div className={`${collapsed ? 'scale-75' : 'scale-100'} transition-transform duration-300`}>
             <Logo />
          </div>
        </div>
        
        <Menu
          mode="inline"
          selectedKeys={[pathname.split('/').pop() || 'dashboard']}
          items={menus}
          className="!border-0 pt-4 px-2 admin-sidebar-menu font-medium"
        />
      </Sider>

      {/* RIGHT SIDE CONTENT */}
      <Layout 
        style={{ 
          marginLeft: sidebarWidth, 
          transition: 'margin-left 0.2s',
          minHeight: '100vh' 
        }}
      >
        {/* FIXED HEADER */}
        <Header 
          className="!bg-white border-b border-gray-100 px-6 flex justify-between items-center h-16 sticky top-0 z-[1000]"
        >
          <div className="flex items-center gap-4">
               {/* <Button
              type="text"
              onClick={toggleSidebar}
              icon={collapsed ? <MenuUnfoldOutlined style={{ fontSize: 18 }} /> : <MenuFoldOutlined  style={{ fontSize: 18 }}/>}
              className="text-xl hover:!bg-gray-100 rounded-lg"
            />
                <Button 
                type="text"
                className="text-2xl"
                 icon={<HeartOutlined style={{ fontSize: 16 }} />} />
            <Button 
            type="text"
              className="text-xl"
             icon={<ShoppingCartOutlined style={{fontSize: 18 }} />} /> */}
          
         
        
          </div>

          <div className="flex items-center gap-6">
            {/* <Button type="text" icon={<BellOutlined className="text-lg text-gray-500" />} />
            <Dropdown menu={{ items: accountMenuItems }} trigger={["click"]} placement="bottomRight">
              <div className="flex items-center gap-3 cursor-pointer p-1 hover:bg-gray-50 rounded-full transition-all">
                <div className="text-right hidden sm:block">
                  <p className="text-sm font-bold text-gray-800 leading-none">Shreya Ojha</p>
                  <p className="text-[10px] text-gray-400 font-medium tracking-wider">ADMIN</p>
                </div>
                <Avatar
                  size="large"
                  src="https://api.dicebear.com/7.x/avataaars/svg?seed=Shreya"
                  className="bg-orange-100 border border-orange-200"
                />
              </div>
            </Dropdown> */}
             <Button
              type="text"
              onClick={toggleSidebar}
              icon={collapsed ? <MenuUnfoldOutlined style={{ fontSize: 19 }} /> : <MenuFoldOutlined  style={{ fontSize: 19 }}/>}
              className="text-xl hover:!bg-gray-100 rounded-lg"
            />
                <Button 
                type="text"
                className="text-2xl"
                 icon={<HeartOutlined style={{ fontSize: 19 }} />} />
            <Button 
            type="text"
              className="text-xl"
             icon={<ShoppingCartOutlined style={{fontSize: 19 }} />} />
               <Button type="text" icon={<BellOutlined style={{fontSize: 19 }} />} />

<Dropdown
  trigger={["click"]}
  placement="bottomRight"
  dropdownRender={() => (
    <div className="w-72 bg-white rounded-2xl shadow-[0_10px_40px_rgba(0,0,0,0.1)] border border-gray-100 overflow-hidden mt-2">
      
      {/* 1. PROFILE SECTION (As per Image) */}
      <div className="flex items-center gap-3 p-5">
       <Avatar
  size={50}
  src="http://googleusercontent.com/image_collection/image_retrieval/4750184486008387528_0"
  className="border-2 border-pink-100 shadow-sm"
/>
        <div className="flex flex-col">
          <p className="font-bold text-[15px] text-gray-800 leading-tight">Shreya Ojha</p>
          <p className="text-sm text-gray-400 font-medium">shreya@example.com</p>
        </div>
      </div>

      {/* 2. THEME SWITCHER (As per Image - Rounded Box style) */}
      <div className="px-4 pb-4">
        <div className="flex bg-[#F6F6F7] p-1 rounded-xl justify-between border border-gray-100">
          <button className="flex-1 flex items-center justify-center py-2 bg-white rounded-lg shadow-sm text-purple-600 border border-gray-100">
            ☀️
          </button>
          <button className="flex-1 flex items-center justify-center py-2 text-gray-400 hover:text-gray-600 transition-all">
            🌙
          </button>
         
        </div>
      </div>

      <div className="h-[1px] bg-gray-50 mx-4"></div>

      {/* 3. MENU ITEMS (As per Image - Clean with Icons) */}
      <div className="p-2">
        <div className="flex items-center gap-3 px-4 py-3 text-gray-600 hover:bg-gray-50 rounded-xl cursor-pointer transition-all group">
          <UserOutlined className="text-lg opacity-60 group-hover:opacity-100" />
          <span className="font-medium text-[14px]">View Profile</span>
        </div>

        <div className="flex items-center gap-3 px-4 py-3 text-gray-600 hover:bg-gray-50 rounded-xl cursor-pointer transition-all group">
          <ShoppingCartOutlined className="text-lg opacity-60 group-hover:opacity-100" />
          <span className="font-medium text-[14px]">Store</span>
        </div>

        <div 
        onClick={goToLegalPage}
        className="flex items-center gap-3 px-4 py-3 text-gray-600 hover:bg-gray-50 rounded-xl cursor-pointer transition-all group">
          <LockOutlined className="text-lg opacity-60 group-hover:opacity-100" />
          <span className="font-medium text-[14px]">Privacy Policy</span>
        </div>

        <div className="flex items-center gap-3 px-4 py-3 text-gray-600 hover:bg-gray-50 rounded-xl cursor-pointer transition-all group">
          <SettingOutlined className="text-lg opacity-60 group-hover:opacity-100" />
          <span className="font-medium text-[14px]">Settings</span>
        </div>

        <div className="h-[1px] bg-gray-50 mx-2 my-2"></div>

        <div className="flex items-center gap-3 px-4 py-3 text-red-500 hover:bg-red-50 rounded-xl cursor-pointer transition-all font-semibold group">
          <LogoutOutlined className="text-lg" />
          <span className="text-[14px]">Log Out</span>
        </div>
      </div>
    </div>
  )}
>
  <div className="cursor-pointer hover:opacity-80 transition-opacity">
<Avatar
  size={22}
  // src="/images/logo/profile.svg"
  src="/images/logo/profile2.png"
  className=" text-orange-600 border-2 border-white  "
/>
  </div>
</Dropdown>


          </div>
           
        </Header>
           <div className="hidden md:block">
               <Breadcrumb items={getBreadcrumbs(pathname)} className="text-xs opacity-60" />
            </div>

        {/* SCROLLABLE BODY */}
        <Content className="p-6 md:p-8 bg-[#fbfbfb]">
          <div className="max-w-7xl mx-auto">
            <div className="mb-6">
               <h1 className="text-2xl font-extrabold text-gray-800 capitalize tracking-tight">
                {pathname.split('/').pop()?.replace('-', ' ') || 'Dashboard'}
               </h1>
            </div>

            <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-8 min-h-[calc(100vh-200px)]">
              {children}
            </div>
          </div>
        </Content>
      </Layout>

      <style jsx global>{`
    .admin-sidebar-menu .ant-menu-item {
    border-radius: 12px !important;
    margin-bottom: 6px !important;
    height: 48px !important;
    transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1) !important; /* Smooth animation */
  }

  /* CLICK EFFECT (Zoom out/Scale down) */
  .admin-sidebar-menu .ant-menu-item:active {
    transform: scale(0.95); /* Click karne par 5% chhota dikhega */
  }

  /* SELECTED STATE STYLE */
  .admin-sidebar-menu .ant-menu-item-selected {
    background-color: #fff7ed !important; /* Light orange */
    color: #f97316 !important; /* Orange text */
    font-weight: 700 !important;
    box-shadow: 0 4px 12px rgba(249, 115, 22, 0.1); /* Halka orange shadow */
  }

  /* Icon color in selected state */
  .admin-sidebar-menu .ant-menu-item-selected .anticon {
    color: #f97316 !important;
    transform: scale(1.1); /* Selected icon thoda bada dikhega */
  }

  /* Hover effect for extra polish */
  .admin-sidebar-menu .ant-menu-item:hover {
    background-color: #f9fafb !important;
    transform: translateX(4px); /* Hover par thoda right side move hoga */
  }
      `}</style>
    </Layout>
  );
};

export default AdminLayout;