
'use client';

import { LoginOutlined } from '@ant-design/icons';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

const UserLogin = () => {
    const router=useRouter()
  const [step, setStep] = useState(1); // 1: Mobile Input, 2: OTP Input
  const [mobileNumber, setMobileNumber] = useState('');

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
          Login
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
          
          <div className="space-y-8">
           
              <div className="space-y-6">
                <div className="relative border-b-2 border-zinc-200 dark:border-zinc-700 focus-within:border-blue-500 dark:focus-within:border-orange-500 transition-all py-1">
                    <h3 className="text-[18px] font-semibold text-zinc-800 dark:text-white  mb-3">
    Login via Phone Number
  </h3>
                  <div className="flex items-center gap-2">
                     {/* Heading */}

                    <span className="text-[18px] text-zinc-600 dark:text-zinc-300">+91</span>
                    <input
                      type="tel"
                      autoFocus
                      value={mobileNumber}
                      onChange={(e) => setMobileNumber(e.target.value.replace(/\D/g, ''))}
                      className="w-full bg-transparent outline-none py-1 text-[18px] "
                      placeholder="Enter Mobile Number"
                    />
                 
                  </div>
               
                </div>
                         <p className="text-[12px] text-zinc-500">
                  By continuing, you agree to <span className="text-blue-600 dark:text-orange-400 text-[12px]">Terms of Use</span> and <span className="text-blue-600 dark:text-orange-400 text-[12px]  ">Privacy Policy</span>.
                </p>

             

                 <p className=' flex justify-center items-center'> or </p>
                <div className="">
  {/* Heading */}
  <h3 className="text-[18px] font-semibold text-zinc-800 dark:text-white  mb-3">
    Login via Password
  </h3>

  {/* Bootstrap Style Box Input */}
  <div className="space-y-4">
    <div className="relative">
      <input 
        type="password" 
        className="w-full px-4 py-3 bg-white dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-600 rounded-md focus:ring-2 focus:ring-blue-500 dark:focus:ring-orange-500 focus:border-transparent outline-none text-zinc-800 dark:text-white transition-all placeholder-zinc-400 text-sm"
        placeholder="Enter your password"
      />
    </div>
  </div>
</div>

                <button
               onClick={() => router.push('/auth/verify-otp')}
                  className="w-full py-3.5 bg-zinc-100 border-1 rounded-md  hover:bg-blue-400 hover:text-white disabled:bg-orange-300 dark:disabled:bg-zinc-700 text-zinc-700  shadow-md transition-all active:scale-[0.98]"
                >
                  CONTINUE
                </button>
              </div>
          
        
          </div>

          {/* Footer Branding */}
          <div className="mt-auto pt-6 text-center">
             <Link href="/auth/signup" className="text-zinc-700  dark:text-orange-400  shadow-md px-10 py-3 border border-zinc-100 dark:border-zinc-700 w-full rounded-sm hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-colors"
       
            >
              New to our platform? Create an account
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
};

export default UserLogin;

