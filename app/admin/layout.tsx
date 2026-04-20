import type { FC } from "react";
import AdminLayout from "@/components/admin/AdminLayout";
import ChildrenInterface from "@/interface/children.interface";
import { SessionProvider } from "next-auth/react";

const AdminLayoutRouter: FC<ChildrenInterface> = ({ children }) => {
  return (
    
   <AdminLayout>
      {children}
    </AdminLayout>

   
 
  );
};

export default AdminLayoutRouter;

