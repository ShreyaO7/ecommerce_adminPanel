import type { FC } from "react";
import ChildrenInterface from "@/interface/children.interface";
import UserLayout from "@/components/user/UserLayout";

const UserLayoutRouter: FC<ChildrenInterface> = ({ children }) => {
  return (
  <UserLayout>
   {children}
  </UserLayout>
      
   
  );
};

export default UserLayoutRouter;