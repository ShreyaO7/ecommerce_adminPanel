'use client'
import React, { useState } from "react";
import { 
  CreditCardOutlined, 
  WalletOutlined, 
  BankOutlined, 
  SafetyCertificateOutlined, 
  PlusOutlined,
  CheckCircleFilled 
} from "@ant-design/icons";
import { Avatar, Divider, Tag } from "antd";


const Payments = () => {
  const [selectedMethod, setSelectedMethod] = useState("card1");

  const wallets = [ 
    { id: "amz", name: "Amazon Pay", img: "/images/logo/amazon-pay.png" },
    { id: "google", name: "googleWallet", img: "/images/logo/google-wallet.svg" },
  ];
const upiApps = [
    { id: "gpay", name: "G-Pay", img: '/images/logo/google-pay.png' },

    { id: "ptm", name: "Paytm", img: "/images/logo/paytm.png" },
  ];

  return (
    <section className="bg-gray-50 min-h-screen py-10 font-sans">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8 px-4">
        
        {/* LEFT COLUMN: PAYMENT OPTIONS */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-8 flex items-center gap-2">
              <SafetyCertificateOutlined className="text-blue-600" /> Select Payment Method
            </h2>

            {/* CREDIT / DEBIT CARDS */}
            <div className="mb-10">
              <div className="flex justify-between items-center mb-4">
                <div className="flex items-center gap-2">
                  <CreditCardOutlined className="text-xl text-gray-600" />
                  <span className="font-bold text-gray-700">Saved Cards</span>
                </div>
                <button className="text-orange-500 text-sm font-bold flex items-center gap-1 hover:underline">
                  <PlusOutlined /> ADD NEW CARD
                </button>
              </div>

              <div 
                onClick={() => setSelectedMethod("card1")}
                className={`border-2 rounded-xl p-5 flex items-center justify-between cursor-pointer transition-all ${
                  selectedMethod === "card1" ? "border-orange-500 bg-orange-50/30" : "border-gray-100 hover:border-gray-300"
                }`}
              >
                <div className="flex items-center gap-4">
                  <Avatar shape="square" size="large" src="https://upload.wikimedia.org/wikipedia/commons/2/28/Mastercard-logo.png" className="bg-white" />
                  <div>
                    <p className="font-semibold text-gray-800">HDFC Bank Debit Card</p>
                    <p className="text-sm text-gray-500">•••• •••• •••• 7133</p>
                  </div>
                </div>
                {selectedMethod === "card1" && <CheckCircleFilled className="text-orange-500 text-xl" />}
              </div>
            </div>

            {/* UPI SECTION */}
            <div className="mb-10">
              <div className="flex items-center gap-2 mb-4">
                <BankOutlined className="text-xl text-gray-600" />
                <span className="font-bold text-gray-700">UPI Payments</span>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {upiApps.map((upi) => (
                  <div
                    key={upi.id}
                    onClick={() => setSelectedMethod(upi.id)}
                    className={`border-2 rounded-xl p-4 flex flex-col items-center gap-2 cursor-pointer transition-all ${
                      selectedMethod === upi.id ? "border-orange-500 bg-orange-50/30" : "border-gray-100 hover:border-gray-200"
                    }`}
                  >
                    <Avatar size={45} src={upi.img} className="p-1 bg-white" />
                    <span className="text-xs font-medium text-gray-600">{upi.name}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* WALLETS */}
            <div className="mb-10">
              <div className="flex justify-between items-center mb-4">
                <div className="flex items-center gap-2">
                  <WalletOutlined className="text-xl text-gray-600" />
                  <span className="font-bold text-gray-700">Wallets</span>
                </div>
                <button className="text-orange-500 text-sm font-bold flex items-center gap-1 hover:underline">
                  <PlusOutlined /> ADD NEW WALLET
                </button>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {wallets.map((wallet) => (
                  <div
                    key={wallet.id}
                    onClick={() => setSelectedMethod(wallet.id)}
                    className={`border-2 rounded-xl p-4 flex flex-col items-center gap-2 cursor-pointer transition-all ${
                      selectedMethod === wallet.id ? "border-orange-500 bg-orange-50/30" : "border-gray-100 hover:border-gray-200"
                    }`}
                  >
                    <Avatar size={45} src={wallet.img} className="p-1 bg-white" />
                    <span className="text-xs font-medium text-gray-600">{wallet.name}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* COD */}
            <div 
              onClick={() => setSelectedMethod("cod")}
              className={`border-2 rounded-xl p-5 flex items-center justify-between cursor-pointer transition-all ${
                selectedMethod === "cod" ? "border-orange-500 bg-orange-50/30" : "border-gray-100 hover:border-gray-300"
              }`}
            >
              <div className="flex items-center gap-4">
                <Avatar icon={<BankOutlined />} className="bg-gray-100 text-gray-600" />
                <div>
                  <p className="font-semibold text-gray-800 text-sm">Cash on Delivery</p>
                  <p className="text-xs text-gray-500 italic">Pay via Cash/UPI on delivery</p>
                </div>
              </div>
              {selectedMethod === "cod" && <CheckCircleFilled className="text-orange-500 text-xl" />}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: PRICE DETAILS */}
        <div className="space-y-4 h-fit sticky top-10">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h2 className="text-sm font-bold text-gray-500 tracking-wider uppercase mb-6">Price Details (1 Item)</h2>
            
            <div className="space-y-4 text-gray-700">
              <div className="flex justify-between">
                <span>Total MRP</span>
                <span>₹4,999</span>
              </div>
              <div className="flex justify-between">
                <span>Discount on MRP</span>
                <span className="text-green-600">-₹500</span>
              </div>
              <div className="flex justify-between">
                <span>Convenience Fee <Tag color="green" className="ml-1">FREE</Tag></span>
                <span className="line-through text-gray-400">₹99</span>
              </div>
              
              <Divider className="my-2" />
              
              <div className="flex justify-between font-bold text-xl text-gray-800">
                <span>Total Amount</span>
                <span>₹4,499</span>
              </div>
            </div>

            <button className="w-full bg-orange-500 text-white py-4 mt-8 rounded-lg font-bold text-lg shadow-lg shadow-orange-200 hover:bg-orange-600 transition-all transform hover:-translate-y-1 active:scale-95">
              PLACE ORDER
            </button>
          </div>
          
          <div className="flex items-center justify-center gap-4 py-4 px-2 bg-gray-100 rounded-xl opacity-70">
            <img src="https://constant.myntassets.com/checkout/assets/img/footer-bank-ssl.png" className="h-4" alt="secure" />
            <img src="https://constant.myntassets.com/checkout/assets/img/footer-bank-visa.png" className="h-4" alt="visa" />
            <img src="https://constant.myntassets.com/checkout/assets/img/footer-bank-mc.png" className="h-4" alt="mastercard" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Payments;