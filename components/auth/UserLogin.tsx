
'use client';


import { GoogleCircleFilled, GoogleOutlined, LoginOutlined } from '@ant-design/icons';
import { zodResolver } from "@hookform/resolvers/zod";
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { loginSchema } from '@/app/lib/validation/loginSchema';
import axios from 'axios';
import { signIn } from "next-auth/react";
import clientCatchError from '@/app/lib/client-catch-error';

const UserLogin = () => {
    const router=useRouter()

 const{register,handleSubmit,formState:{errors}}=useForm({
    resolver:zodResolver(loginSchema)
 })

 const onSubmit=async(values:any)=>{
    console.log(values);
    try{
     const res = await signIn("credentials", {
  email: values.email,
  password: values.password,
  redirect: false,
});
        if(res?.ok){
            router.push('/user/home')
        }
    }catch(err:any){
        alert(err.response?.data?.message || "Something went wrong")
    }
 }

 const signInWithGoogle=async()=>{
    try{
      const payload={
        callbackUrl:"http://localhost:3000/user/home",
        redirect:true
      }
        const res=await signIn('google',payload)
        console.log(res);
    }catch(err){
        clientCatchError(err)
    }
 }

  return (
    <div className="min-h-screen bg-[#f1f3f6] dark:bg-zinc-900 flex items-center justify-center p-0 md:p-4 transition-colors duration-300">
      
      {/* Main Auth Container (Flipkart Style Split) */}
      <div className="w-full max-w-[850px] min-h-[540px] bg-white dark:bg-zinc-800 flex flex-col md:flex-row shadow-2xl overflow-hidden md:rounded-sm">
        
        {/* Left Side: Brand Panel (Blue/Orange Gradient) */}
        <div className="w-full md:w-2/5 bg-gradient-to-b from-blue-500 to-blue-400 dark:from-orange-400 dark:to-orange-500 p-10 flex flex-col justify-between text-white">
          <div>
            <h2 className="text-2xl font-bold mb-4">
                <span className="mr-2">
                   <LoginOutlined /> 
                </span>
          LOGIN
            </h2>
            <p className="text-blue-100 dark:text-orange-100 text-lg leading-relaxed">
              
                 "Get access to your Orders, Wishlist and Recommendations" 
              
            </p>
          </div>
          {/* Bottom Illustration Placeholder (Typical Myntra/Flipkart) */}
          <div className="hidden md:block opacity-70 text-8xl self-center">
            { "🛍️" }
          </div>
        </div>

        {/* Right Side: Form Panel */}
        <div className="w-full md:w-3/5 p-8 md:p-12 flex flex-col justify-between relative bg-white dark:bg-zinc-800">
          < form onSubmit={handleSubmit(onSubmit)}>  

            <div className="space-y-8">
           
              <div className="space-y-6">
                <div className="relative  py-1">
                  
          <div className="relative border-b-2 border-zinc-200 dark:border-zinc-700 focus-within:border-blue-600 dark:focus-within:border-orange-500 transition-all py-2  ">
              {/* <label className="text-[11px] font-bold text-zinc-400 uppercase absolute -top-5">Full Name</label> */}
          <input 
                type="email"  required
                  className="w-full bg-transparent outline-none  text-[18px] dark:text-white pt-2 placeholder-zinc-500"
                placeholder="Enter your email"
                
            {...register('email')}       
               
              />
              {errors.email && <span className="text-red-500 text-[12px]">{errors.email.message}</span>}
              
        </div>
           <div className="relative border-b-2 border-zinc-200 dark:border-zinc-700 focus-within:border-blue-600 dark:focus-within:border-orange-500 transition-all py-2 mt-2">
              {/* <label className="text-[11px] font-bold text-zinc-400 uppercase absolute -top-5">Full Name</label> */}
          <input 
                type="password"  required
                  className="w-full bg-transparent outline-none  text-[18px] dark:text-white pt-2 placeholder-zinc-500"
                placeholder="Enter your password"
                
            {...register('password')}
            
               
              />
              {errors.password && <span className="text-red-500 text-[12px]">{errors.password.message}</span>}
              
            </div>

             </div>
               
                         <p className="text-[12px] text-zinc-500">
                  By continuing, you agree to <span className="text-blue-600 dark:text-orange-400 text-[12px]">Terms of Use</span> and <span className="text-blue-600 dark:text-orange-400 text-[12px]  ">Privacy Policy</span>.
                </p>

             

                 {/* <p className=' flex justify-center items-center'> or </p>
 <div className="">
  
  <h3 className="text-[18px] font-semibold text-zinc-800 dark:text-white  mb-3">
    Login via Password
  </h3>


  <div className="space-y-4">
    <div className="relative">
      <input 
        type="password" 
        className="w-full px-4 py-3 bg-white dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-600 rounded-md focus:ring-2 focus:ring-blue-500 dark:focus:ring-orange-500 focus:border-transparent outline-none text-zinc-800 dark:text-white transition-all placeholder-zinc-400 text-sm"
        placeholder="Enter your password"
      />
    </div>
  </div>
</div> */}

                <button
              
                  className="w-full py-3.5 bg-zinc-100 border-1 rounded-md  hover:bg-blue-400 hover:text-white disabled:bg-orange-300 dark:disabled:bg-zinc-700 text-zinc-700  shadow-md transition-all active:scale-[0.98]"
                >
                  CONTINUE
                </button>
              </div>
              <p className='flex justify-center items-center '> or</p>
                   <button
                   type='button'  
                   onClick={signInWithGoogle}
              
                  className="w-full py-3.5 bg-zinc-100 border-1 rounded-md  hover:bg-blue-400 hover:text-white disabled:bg-orange-300 dark:disabled:bg-zinc-700 text-zinc-700  shadow-md transition-all active:scale-[0.98]"
                >
             <span className='mr-2 text-xl'><GoogleCircleFilled /></span> LOGIN VIA GOOGLE
                </button>
          
       
          </div>

          {/* Footer Branding */}
          <div className=" pt-6  mt-5 text-center">
             <Link href="/auth/signup" className="text-zinc-700  dark:text-orange-400  shadow-md px-5 py-2 border border-zinc-100 dark:border-zinc-700 w-full rounded-sm hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-colors"
       
            >
              New to our platform? Create an account
            </Link>
          </div>
          </form>
        

        </div>
      </div>
    </div>
  );
};

export default UserLogin;

