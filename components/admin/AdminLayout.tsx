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
  GiftOutlined
} from '@ant-design/icons';
import Link from 'next/link';
import Logo from '../shared/Logo';
import type { MenuProps } from 'antd';
import { usePathname } from 'next/navigation';
import ChildrenInterface from '@/interface/children.interface';

const { Sider, Header, Content } = Layout;

const AdminLayout: FC<ChildrenInterface> = ({ children }) => {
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
    { icon: <SettingOutlined />, label: <Link href="/admin/settings">Settings</Link>, key: 'settings' },
  ];

  const accountMenuItems: MenuProps['items'] = [
    { icon: <UserOutlined />, key: 'profile', label: 'My Profile' },
    { icon: <SettingOutlined />, key: 'settings', label: 'Settings' },
    { type: 'divider' },
    { icon: <LogoutOutlined />, key: 'logout', label: 'Logout', danger: true },
  ];

  const getBreadcrumbs = (path: string) => {
    const paths = path.split('/').filter(Boolean);
    return paths.map((item, index) => ({
      title: item.charAt(0).toUpperCase() + item.slice(1),
      href: '/' + paths.slice(0, index + 1).join('/'),
    }));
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
          className="bg-white border-b border-gray-100 px-6 flex justify-between items-center h-16 sticky top-0 z-[1000]"
        >
          <div className="flex items-center gap-4">
            <Button
              type="text"
              onClick={toggleSidebar}
              icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
              className="text-lg hover:!bg-gray-100 rounded-lg"
            />
            <div className="hidden md:block">
               <Breadcrumb items={getBreadcrumbs(pathname)} className="text-xs opacity-60" />
            </div>
          </div>

          <div className="flex items-center gap-6">
            <Button type="text" icon={<BellOutlined className="text-lg text-gray-500" />} />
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
            </Dropdown>
          </div>
        </Header>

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