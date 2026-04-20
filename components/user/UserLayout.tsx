'use client'

import {  useState, type FC } from "react";
import ChildrenInterface from "@/interface/children.interface";
import { AntdRegistry } from "@ant-design/nextjs-registry";
import Logo from "../shared/Logo";
import Link from "next/link";
import { BellOutlined,  HeartOutlined,  SearchOutlined,  ShoppingCartOutlined} from "@ant-design/icons";
import UserDropdown from "./UserProfile";
import Input from "antd/es/input";
import ThemeToggle from "../common/ThemeToggle";
import { useSession } from "next-auth/react";


const menus = [
    {
        label: <ShoppingCartOutlined />,
        href: "/user/add-to-cart",
    },
    {
        label: <HeartOutlined />,
        href: "/user/wishlist",
    },
 
  {
    label: <BellOutlined />,
    href: "/user/notification",
  }
    // {
    //     label: <OrderedListOutlined />,
    //     href: "/orders",
    // },


];

const UserLayout: FC<ChildrenInterface> = ({ children }) => {
    const [search, setSearch] = useState<string>('');
    // yeh use krengy jb client side kon user logged h ye pta krna ho 
    const session = useSession();
    console.log("Session data:", session);
    console.log("STATUS:", session.status);
console.log("session data from client side :", session.data);


  return (
    <AntdRegistry>
      
    <nav className="relative z-[1000] bg-white dark:bg-zinc-900 text-black dark:text-white shadow-lg sticky px-12 py-3 top-0 left-0 justify-between items-center flex ">
<Logo />
<div className=" flex items-center gap-3">
           <div className="w-full md:w-120">
          <Input
            size="large"
            placeholder="Search for products..."
            prefix={<SearchOutlined className="text-gray-400" />}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="rounded-full border-none shadow-sm"
          />
        </div>
        <ThemeToggle />
    {/* Pehle Dropdown dikhate hain (Profile Section) */}
          <UserDropdown userName="Shreya" />
{
    menus.map((item, index) => (
        <Link  className="hover:bg-orange-500 hover:text-white px-3 py-2 " key={index} href={item.href}>{item.label}</Link>
    ))
}
        </div>
  
        </nav>
        <div className="h-[300]">{children}</div>
     
    
    </AntdRegistry>
  
  );
};

export default UserLayout;