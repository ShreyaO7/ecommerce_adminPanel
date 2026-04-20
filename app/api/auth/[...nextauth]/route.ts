
import axios from "axios";
import NextAuth, { NextAuthOptions, Session, User } from "next-auth";
import { JWT } from "next-auth/jwt";
import Credentials from "next-auth/providers/credentials";
import CredentialsProvider from "next-auth/providers/credentials";
import GoogleProvider from "next-auth/providers/google";

//ek constant bna do aur export krdo kyoki nextAuth jb login karega toh session ki info yhi se fetch krega
//get req krega jisse next.js kon login h iski info nikaal ske aur post req krega jb login karega 
//isme humne nextAuth ko customize krna seekha 
interface CustomSessionInterface extends Session{
    user:{
        id?:string
        email?:string
        name?:string
        gender?:string
    }
}
interface customUserInterface extends User{
    gender:string
}

export const authOptions: NextAuthOptions = {
 providers: [
    // login systems
  CredentialsProvider({
    name: "Credentials",
    credentials: {
      email: { label:"Email",name:"email", type: "text"},
      password: { label:"Password",name:"password", type: "password" }
    },
    async authorize(credentials, req) {
      // Add logic here to look up the user from the credentials supplied
      try {
          console.log("CREDENTIALS:", credentials);
        // this is user input 
        const payload={
          email:credentials?.email,
          password:credentials?.password
        }
        const {data}=await axios.post(`${process.env.SERVER}/api/user/login`,payload)
        console.log("logged in",data);
        return data;
      } catch (err) {
        return null
        
      }
 
    }
  }),

  GoogleProvider({
    clientId: process.env.GOOGLE_CLIENT_ID!,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
  }),
],
pages: {
  signIn: "/user/login",
},
session: {
  strategy: "jwt",
},
// customize kar rhe h  session ki info ko session me sirf email aur 
//password tha ab hum usme id bhi set krengy
// nextAuth ka customization layer h
  callbacks: {
    // yeh func isly bna rhe h ki google se authenticate hua h ya ni yeh pta krne k ly
    async SignIn({user,account}){
        const customUser= user as customUserInterface
        if(account.provider==="google"){
            try {

                const payload={
                    email:customUser?.email,
                    provider:"google"
                }
                const {data}=await axios.post(`${process.env.SERVER}/api/user/login`,payload)
              customUser.id=data.id,
              customUser.name=data.name,
              customUser.email=data.email,
              customUser.gender=data.gender
              return true
            } catch (error) {
                return false
                
            }
        }
        
    },
    //  JWT callback
    async jwt({ token, user }) {
        const customUser= user as customUserInterface
      if (customUser) {
        token.id = customUser.id as string; //  save user ; //  save id in token
        token.gender=customUser.gender
      }
      return token;
    },

    //  Session callback
    async session({ session, token }) {
   const customSession= session as CustomSessionInterface
   if(token){
    customSession.user.id=token.id as string,
    customSession.user.gender=token.gender as string
   }
   return customSession;
    },
  
  },
  secret: process.env.NEXTAUTH_SECRET
}   

const handler = NextAuth(authOptions);
// nextAuth internally handle krta h  GET(to fetch session) POST(login/logout) and POST(to login)
export {handler as GET, handler as POST} 



