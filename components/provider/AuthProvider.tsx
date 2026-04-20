"use client";

import { SessionProvider } from "next-auth/react";
import UserLayout from "../user/UserLayout";

export default function AuthProvider({ children }: any) {
  return(
<SessionProvider>
 
  {children}
 
  </SessionProvider> 

  ) 
}