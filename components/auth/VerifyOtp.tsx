'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';

const OtpVerification = () => {
  const router = useRouter();
  const [otp, setOtp] = useState(['', '', '', '']);
  const [timer, setTimer] = useState(30);
  const [status, setStatus] = useState('idle'); // 'idle' | 'verifying' | 'success'
  const inputRefs = [useRef<HTMLInputElement>(null), useRef<HTMLInputElement>(null), useRef<HTMLInputElement>(null), useRef<HTMLInputElement>(null)];

  // Timer for Resend OTP
//   useEffect(() => {
//     if (timer > 0 && status === 'idle') {
//       const interval = setInterval(() => setTimer(timer - 1), 1000);
//       return () => clearInterval(interval);
//     }
//   }, [timer, status]);

//   const handleChange = (value, index) => {
//     if (isNaN(value)) return;
//     const newOtp = [...otp];
//     newOtp[index] = value.substring(value.length - 1);
//     setOtp(newOtp);

//     if (value && index < 3) {
//       inputRefs[index + 1].current.focus();
//     }
//   };

//   const handleKeyDown = (e, index) => {
//     if (e.key === 'Backspace' && !otp[index] && index > 0) {
//       inputRefs[index - 1].current.focus();
//     }
//   };

  const handleChange = (value: string, index: number) => {
    if (isNaN(Number(value))) return;
    const newOtp = [...otp];
    newOtp[index] = value.substring(value.length - 1);
    setOtp(newOtp);

    if (value && index < 3) {
      inputRefs[index + 1].current?.focus();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, index: number) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs[index - 1].current?.focus();
    }
  };

  const handleVerify = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('verifying');
    
    // 1. Simulate API Verification
    setTimeout(() => {
      setStatus('success'); // Show Success UI
      
      // 2. Navigate to Home after 2 seconds of success message
      setTimeout(() => {
        router.push('/'); 
      }, 2000);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-[#f1f3f6] dark:bg-zinc-900 flex items-center justify-center p-4 transition-colors duration-300">
      
      <div className="w-full max-w-[440px] bg-white dark:bg-zinc-800 p-10 shadow-2xl md:rounded-sm border border-zinc-100 dark:border-zinc-700 relative overflow-hidden">
        
        {/* SUCCESS OVERLAY - Myntra Style */}
        {status === 'success' && (
          <div className="absolute inset-0 bg-white dark:bg-zinc-800 z-50 flex flex-col items-center justify-center animate-in fade-in zoom-in duration-500">
            <div className="w-20 h-20 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mb-4">
              <svg className="w-10 h-10 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h2 className="text-xl font-black text-zinc-800 dark:text-white uppercase tracking-tight">Account Created!</h2>
            <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-2">Redirecting to your feed...</p>
          </div>
        )}

        {/* MAIN OTP CONTENT */}
        <div className={status === 'success' ? 'opacity-0' : 'opacity-100'}>
          <div className="text-center  mb-10">
            <h2 className="text-2xl font-black text-zinc-800 dark:text-white">Verify OTP</h2>
            <p className=" text-zinc-500 dark:text-zinc-400 mt-2">
              Sent to <span className=" text-zinc-700 dark:text-zinc-200 ">+91 9876543210</span>
            </p>
          </div>

          <form onSubmit={handleVerify} className="space-y-8">
            <div className="flex justify-between gap-3">
              {otp.map((digit, index) => (
                <input
                  key={index}
                  ref={inputRefs[index]}
                  type="text"
                  maxLength={1}
                  value={digit}
                  disabled={status === 'verifying'}
                  onChange={(e) => handleChange(e.target.value, index)}
                  onKeyDown={(e) => handleKeyDown(e, index)}
                  className="w-14 h-16 text-center text-2xl font-black border-2 border-zinc-200 dark:border-zinc-700 rounded-md focus:border-blue-600 dark:focus:border-orange-500 outline-none bg-transparent dark:text-white transition-all shadow-sm"
                />
              ))}
            </div>

            <div className="text-center">
              {timer > 0 ? (
                <p className="text-[11px]  text-zinc-400 uppercase font-semibold">
                  Resend in <span className="text-blue-600 dark:text-orange-500">{timer} secs</span>
                </p>
              ) : (
                <button 
                  type="button"
                  onClick={() => setTimer(30)}
                  className="text-[11px] font-black text-rose-500 uppercase tracking-widest hover:underline"
                >
                  Resend OTP
                </button>
              )}
            </div>

            <button
              type="submit"
            //   disabled={otp.some(d => d === '') || status === 'verifying'}
              className="w-full py-4 bg-blue-500 hover:bg-orange-500 disabled:bg-zinc-200 dark:disabled:bg-zinc-700 text-white font-semibold uppercase shadow-lg transition-all flex items-center justify-center gap-3"
              onClick={()=>router.push('/user/home')}
            >
              Verify OTP
            </button>
          </form>

          <div className="mt-10 text-center text-[12px] text-zinc-400  uppercase ">
            Need help? <span className="text-blue-600 dark:text-orange-400 cursor-pointer">Contact Support</span>
          </div>
        </div>

      </div>
    </div>
  );
};

export default OtpVerification;