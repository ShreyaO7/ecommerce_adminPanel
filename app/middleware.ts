

import { getToken } from "next-auth/jwt";
import { NextURL } from "next/dist/server/web/next-url";
import { MiddlewareConfig, NextRequest , NextResponse as res} from "next/server";

// this is the secured way for authentication to protect routes via middleware in next.js 

export const middleware= async (req:NextRequest)=>{
    console.log("Middleware is running");
    // getToken me secret key k through backend se verify kara rhe h ki session created h ya ni
   const session= await getToken({req, secret:process.env.NEXTAUTH_SECRET});
   const pathname=req.nextUrl.pathname;
   console.log(pathname);
//    this is much more scalable approach to protect routes
   if(pathname.startsWith('/login') && session){
       return res.redirect(new URL('/user/home',req.url));
   }
    if(pathname.startsWith('/signup') && session){
    return res.redirect(new URL('/user/home',req.url));
}
if(pathname.startsWith('/user') && !session){
    return res.redirect(new URL('/auth/login',req.url));
    
}
if(pathname.startsWith('/admin') && session){
    return res.redirect(new URL('/auth/login',req.url));
    
}

   if(!session){
     
      return res.redirect(new URL('/auth/login',req.url));  //req.url baseUrl k saath endpoint deta h aur req.nextUrl sirf endpoint deta h 
   }
    console.log("Session:",session);
   return res.next(); // in case if session exist or user is logged in then pass to the next middleware
  
}