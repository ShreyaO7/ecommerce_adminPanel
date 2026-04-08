'use client';

import { GoogleOutlined, SignatureFilled } from '@ant-design/icons';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import React, { useState } from 'react';

const UserSignup = () => {
const router=useRouter()
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    mobile: '',
    password: '',
    otp: ['', '', '', '']
  });
  
  const [isOtpSent, setIsOtpSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleOtpChange = (value: string, index: number) => {
    const newOtp = [...formData.otp];
    newOtp[index] = value.slice(-1);
    setFormData(prev => ({ ...prev, otp: newOtp }));
    if (value && index < 3) {
      document.getElementById(`otp-${index + 1}`)?.focus();
    }
  };

  const handleSignup = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API Call
    setTimeout(() => {
      setLoading(false);
      alert("Account Created Successfully!");
    }, 1500);
  };

  return (
    <div className="min-h-[600px] bg-[#f1f3f6] dark:bg-zinc-900 flex items-center justify-center p-0 md:p-6 transition-colors duration-300 font-sans">
      
      {/* Main Container */}
      <div className="w-full max-w-[900px] min-h-[600px] bg-white dark:bg-zinc-800 flex flex-col md:flex-row shadow-2xl overflow-hidden md:rounded-sm">
        
        {/* Left Side: Brand Panel */}
        <div className="w-full md:w-2/5 bg-gradient-to-b from-blue-500 to-blue-400 dark:from-orange-500 dark:to-orange-600 p-10 flex flex-col justify-between text-white">
          <div>
            <h2 className="text-3xl font-bold mb-4 tracking-tight "> <span className='mr-2'><SignatureFilled /></span>Signup</h2>
            <p className="text-blue-100 dark:text-orange-100 text-lg font-medium opacity-90">
              We look forward to having you join us! Create an account to start shopping.
            </p>
          </div>
          {/* Myntra-style bottom icon */}
          <div className="hidden md:block opacity-50 text-[140px] self-center select-none">🎁</div>
        </div>

        {/* Right Side: Form Panel */}
        <div className="w-full md:w-3/5 p-8 md:p-12 flex flex-col bg-white dark:bg-zinc-800">
          
          <form onSubmit={handleSignup} className="flex-1 space-y-7">
            
            {/* Full Name Field */}
            <div className="relative border-b-2 border-zinc-200 dark:border-zinc-700 focus-within:border-blue-600 dark:focus-within:border-orange-500 transition-all py-1">
              {/* <label className="text-[11px] font-bold text-zinc-400 uppercase absolute -top-5">Full Name</label> */}
              <input 
                type="text" name="fullName" required
                className="w-full bg-transparent outline-none  text-[18px] dark:text-white pt-2 placeholder-zinc-500"
                placeholder="Enter your Name"
                onChange={handleChange}
              />
            </div>

            {/* Email Field */}
            <div className="relative border-b-2 border-zinc-200 dark:border-zinc-700 focus-within:border-blue-600 dark:focus-within:border-orange-500 transition-all py-1">
              {/* <label className="text-[11px] font-bold text-zinc-400 uppercase absolute -top-5">Email ID</label> */}
              <input 
                type="email" name="email" required
                  className="w-full bg-transparent outline-none  text-[18px] dark:text-white pt-2 placeholder-zinc-500"
                placeholder="Enter your Email Address"
                onChange={handleChange}
              />
            </div>

            {/* Phone Number Field */}
            <div className="relative border-b-2 border-zinc-200 dark:border-zinc-700 focus-within:border-blue-600 dark:focus-within:border-orange-500 transition-all py-1">
              {/* <label className="text-[11px] font-bold text-zinc-400 uppercase absolute -top-5">Mobile Number</label> */}
              <div className="flex items-center gap-3 pt-2">
                <span className="text-[18px] text-zinc-500 pt-2">+91</span>
                <input 
                  type="tel" name="mobile" maxLength={10} required
                   className="w-full bg-transparent outline-none  text-[18px] dark:text-white pt-2 placeholder-zinc-500"
                  placeholder="Enter your Mobile Number"
                  onChange={handleChange}
                />
              
              </div>
            </div>

       

            {/* Password Field */}
            <div className="relative border-b-2 border-zinc-200 dark:border-zinc-700 focus-within:border-blue-600 dark:focus-within:border-orange-500 transition-all py-1">
              {/* <label className="text-[11px] font-bold text-zinc-400 uppercase absolute -top-5">Set Password</label> */}
              <input 
                type="password" name="password" required
               className="w-full bg-transparent outline-none  text-[18px] dark:text-white pt-2 placeholder-zinc-500"
                placeholder="Enter your Password"
                onChange={handleChange}
              />
            </div>

            {/* Policy Text */}
            <p className="text-[12px] text-zinc-500 ">
              By signing up, I agree to the <span className="text-blue-600 dark:text-orange-400 font-bold">Terms of Use</span> & <span className="text-blue-600 dark:text-orange-400 font-bold">Privacy Policy</span>
            </p>

            {/* Signup Button */}
            <button
              type="submit"
              disabled={loading}
              onClick={() => router.push('/auth/verify-otp')}
              className="w-full py-3 my-2 bg-gray-100 hover:bg-blue-500 hover:text-white border-1 rounded-md disabled:bg-zinc-200 dark:disabled:bg-zinc-700 text-black    shadow-lg transition-all flex items-center justify-center gap-2"
            >
              {loading && <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />}
              {loading ? 'CREATING ACCOUNT...' : 'CREATE ACCOUNT'}
            </button>
          </form>
          <p className='flex justify-center items-center'>or</p>
          <div className=' '>
            <button className=' my-2 border-1 rounded-md   py-3  w-full hover:bg-blue-500 hover:text-white bg-gray-100 flex items-center justify-center gap-2'>
      <p><GoogleOutlined /> <span>  Signup with Google </span>  </p>    
            </button>

          </div>

          {/* Footer Link */}
          <div className="mt-8 pt-6 border-t border-zinc-100 dark:border-zinc-700 text-center">
            <p className="text-sm text-zinc-500 ">
              Already have an account? 
              <Link  href="/auth/login" className="ml-2 text-blue-600 dark:text-orange-400 font-bold"
          
              >Log in</Link>
            </p>
          </div>

        </div>
      </div>
    </div>
  );
};

export default UserSignup;