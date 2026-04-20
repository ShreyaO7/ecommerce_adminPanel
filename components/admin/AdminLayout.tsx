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
  LockOutlined
} from '@ant-design/icons';
import Link from 'next/link';
import Logo from '../shared/Logo';
import { usePathname, useRouter } from 'next/navigation';
import ChildrenInterface from '@/interface/children.interface';
import { signOut } from "next-auth/react";

const { Sider, Header, Content } = Layout;

const AdminLayout: FC<ChildrenInterface> = ({ children }) => {
  const router = useRouter();
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  const logout = async () => {
      await signOut({ callbackUrl: "/auth/login" });
  };

  const toggleSidebar = () => setCollapsed(!collapsed);

  const menus = [
    { icon: <HomeOutlined />, label: <Link href="/admin/dashboard">Dashboard</Link>, key: 'dashboard' },
    { icon: <AppstoreOutlined />, label: <Link href="/admin/products">Products</Link>, key: 'products' },
    { icon: <ShoppingCartOutlined />, label: <Link href="/admin/orders">Orders</Link>, key: 'orders' },
    { icon: <TeamOutlined />, label: <Link href="/admin/users"> Customers</Link>, key: 'users' },
    { icon: <GiftOutlined />, label: <Link href="/admin/coupons">Coupon & Rewards</Link>, key: 'coupon' },
    { icon: <DollarOutlined />, label: <Link href="/admin/payments">Payments</Link>, key: 'payments' },
    { icon: <BarChartOutlined />, label: <Link href="/admin/reports">Reports</Link>, key: 'reports' },
  ];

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
    <Layout className="min-h-screen bg-[#f8f9fa]">

      {/* SIDEBAR */}
      <Sider
        width={250}
        collapsible
        collapsed={collapsed}
        trigger={null}
        theme="light"
        className="hidden md:block border-r border-gray-100 bg-white"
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
        <div className="flex items-center justify-center py-4 px-2 border-b border-gray-100">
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

      {/* RIGHT SIDE */}
      <Layout
        style={{
          marginLeft: sidebarWidth,
          transition: 'margin-left 0.2s',
          minHeight: '100vh'
        }}
      >

        {/* HEADER */}
        <Header className="!bg-white border-b border-gray-100 px-6 flex justify-between items-center h-16 sticky top-0 z-[1000]">

          <div></div>

          <div className="flex items-center gap-6">

            <Button
              type="text"
              onClick={toggleSidebar}
              icon={collapsed ? <MenuUnfoldOutlined style={{ fontSize: 19 }} /> : <MenuFoldOutlined style={{ fontSize: 19 }} />}
              className="text-[#0d3b66] hover:!bg-[#e7f1ff] rounded-lg"
            />

            <Button type="text" icon={<HeartOutlined style={{ fontSize: 19 }} />} className="text-[#0d3b66]" />
            <Button type="text" icon={<ShoppingCartOutlined style={{ fontSize: 19 }} />} className="text-[#0d3b66]" />
            <Button type="text" icon={<BellOutlined style={{ fontSize: 19 }} />} className="text-[#0d3b66]" />

            <Dropdown
              trigger={["click"]}
              placement="bottomRight"
              popupRender={() => (
                <div className="w-72 bg-white rounded-2xl shadow-[0_10px_40px_rgba(0,0,0,0.08)] border border-gray-100 overflow-hidden mt-2">

                  <div className="flex items-center gap-3 p-5">
                    <Avatar
                      size={50}
                      src="http://googleusercontent.com/image_collection/image_retrieval/4750184486008387528_0"
                      className="border-2 border-[#e7f1ff]"
                    />
                    <div className="flex flex-col">
                      <p className="font-bold text-[15px] text-[#1b263b] leading-tight">Shreya Ojha</p>
                      <p className="text-sm text-gray-400 font-medium">shreya@example.com</p>
                    </div>
                  </div>

                  <div className="h-[1px] bg-gray-100 mx-4"></div>

                  <div className="p-2">

                    <div className="flex items-center gap-3 px-4 py-3 text-[#1b263b] hover:bg-[#f1f7ff] rounded-xl cursor-pointer transition-all">
                      <UserOutlined className="text-lg" />
                      <span className="font-medium text-[14px]">View Profile</span>
                    </div>

                    <div className="flex items-center gap-3 px-4 py-3 text-[#1b263b] hover:bg-[#f1f7ff] rounded-xl cursor-pointer transition-all">
                      <ShoppingCartOutlined className="text-lg" />
                      <span className="font-medium text-[14px]">Store</span>
                    </div>

                    <div
                      onClick={goToLegalPage}
                      className="flex items-center gap-3 px-4 py-3 text-[#1b263b] hover:bg-[#f1f7ff] rounded-xl cursor-pointer transition-all"
                    >
                      <LockOutlined className="text-lg" />
                      <span className="font-medium text-[14px]">Privacy Policy</span>
                    </div>

                    <div className="flex items-center gap-3 px-4 py-3 text-[#1b263b] hover:bg-[#f1f7ff] rounded-xl cursor-pointer transition-all">
                      <SettingOutlined className="text-lg" />
                      <span className="font-medium text-[14px]">Settings</span>
                    </div>

                    <div className="h-[1px] bg-gray-100 mx-2 my-2"></div>

                    <div className="flex items-center gap-3 px-4 py-3 text-[#ff7a00] hover:bg-[#fff3e6] rounded-xl cursor-pointer transition-all font-semibold"
                     onClick={logout}
                    >
                      <LogoutOutlined className="text-lg" />
                      <span className="text-[14px]">
                    
                        Log Out
                       
                   
                        </span>
                    </div>

                  </div>
                </div>
              )}
            >
              <div className="cursor-pointer hover:opacity-80 transition-opacity">
                <Avatar
                  size={22}
                  src="/images/logo/profile2.png"
                  className="border-2 border-[#e7f1ff]"
                />
              </div>
            </Dropdown>

          </div>
        </Header>

        <div className="hidden md:block px-6 pt-3">
          <Breadcrumb items={getBreadcrumbs(pathname)} className="text-xs text-orange-500 bg-[#F8F9FA] opacity-70" />
        </div>

        <Content className="p-6 md:p-8 bg-[#f8f9fa]">
          <div className="max-w-7xl mx-auto">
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
          transition: all 0.2s ease !important;
        }

        .admin-sidebar-menu .ant-menu-item:active {
          transform: scale(0.96);
        }

        .admin-sidebar-menu .ant-menu-item-selected {
          background-color: #e7f1ff !important;
          color: #0d3b66 !important;
          font-weight: 700 !important;
        }

        .admin-sidebar-menu .ant-menu-item-selected .anticon {
          color: #ff7a00 !important;
          transform: scale(1.05);
        }

        .admin-sidebar-menu .ant-menu-item:hover {
          background-color: #f1f7ff !important;
          transform: translateX(4px);
        }
      `}</style>

    </Layout>
  );
};

export default AdminLayout;