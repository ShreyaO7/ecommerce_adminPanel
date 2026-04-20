import type { FC } from "react";
import ChildrenInterface from "@/interface/children.interface";
import UserLayout from "@/components/user/UserLayout";
import AuthProvider from "@/components/provider/AuthProvider";
import { getServerSession } from "next-auth";
import { authOptions } from "../api/auth/[...nextauth]/route";
import { redirect } from "next/navigation";


const UserLayoutRouter: FC<ChildrenInterface> = async({ children }) => {
  // jb server pe logged in user pta krna ho toh we use: aur ye server wla approch h jisse hum as a 
  // middleware lga rhe ki agar user logged in na ho toh(i.e session na ho ) toh loin page pe redirect krenge
  const session =  await getServerSession(authOptions);
  if(!session){
    redirect("/auth/login")
  }
  console.log("Session data from server component:", session); 
  return (

<AuthProvider>
  <UserLayout>
   {children}
  </UserLayout>
  </AuthProvider>

  );
};

export default UserLayoutRouter;