'use client'

import React from 'react'
import { Avatar, Select } from 'antd'
import { EyeFilled } from '@ant-design/icons'

const data = [
  {
    orderId: "ORD1001",
    userId: "USR001",
    customerName: "Amit Sharma",
    address: "123 Main street Mussorie uttarakhand",
    product: {
      productId: "P101",
      productName: "Wireless Mouse",
      qty: 1,
      price: 799
    },
    totalAmount: 799,
    paymentMethod: "UPI",
    status: "pending",
    createdAt: "2026-01-20"
  },
  {
    orderId: "ORD1002",
    userId: "USR002",
    customerName: "Neha Verma",
    address: "123 Main street Mussorie uttarakhand",
    product: {
      productId: "P102",
      productName: "Keyboard",
      qty: 1,
      price: 1499
    },
    totalAmount: 1499,
    paymentMethod: "Card",
    status: "confirmed",
    createdAt: "2026-01-21"
  },
  {
    orderId: "ORD1003",
    userId: "USR003",
    customerName: "Rahul Singh",
    address: "123 Main street Mussorie uttarakhand",
    product: {
      productId: "P104",
      productName: "Headphones",
      qty: 1,
      price: 2499
    },
    totalAmount: 2499,
    paymentMethod: "COD",
    status: "shipped",
    createdAt: "2026-01-22"
  }
]

const Orders = () => {

  return (
    <div className="p-6 bg-[#f8f9fa] min-h-screen">

      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-[#0d3b66] mb-6">
          Orders Management
        </h1>
      </div>

      <section className="bg-white rounded-2xl shadow-sm p-6 border border-gray-100">

        <div className="overflow-x-auto">
          <table className="min-w-[1300px] text-left border-collapse">

            {/* TABLE HEAD */}
            <thead>
              <tr className="bg-[#e7f1ff] text-[#0d3b66] text-sm uppercase tracking-wider">
                <th className="p-4">Customer</th>
                <th className="p-4">Product</th>
                <th className="p-4">Price</th>
                <th className="p-4">Payment</th>
                <th className="p-4">Qty</th>
                <th className="p-4">Address</th>
                <th className="p-4">Status</th>
                <th className="p-4">Date</th>
                <th className="p-4">Action</th>
              </tr>
            </thead>

            {/* TABLE BODY */}
            <tbody>
              {data.map((item) => (
                <tr
                  key={item.orderId}
                  className="border-b border-gray-100 hover:bg-[#f1f7ff] transition"
                >
                  {/* Customer */}
                  <td className="p-4">
                    <div className='flex gap-3 items-center'>
                      <Avatar size='large' className='bg-[#0d3b66]'>
                        {item.customerName?.charAt(0)}
                      </Avatar>
                      <div className='flex flex-col'>
                        <h1 className='font-semibold text-[#1b263b]'>
                          {item.customerName}
                        </h1>
                        <label className='text-gray-500 text-sm'>
                          {item.userId}
                        </label>
                      </div>
                    </div>
                  </td>

                  {/* Product */}
                  <td className="p-4 text-[#0d3b66] font-medium">
                    {item.product.productName}
                  </td>

                  {/* Price */}
                  <td className="p-4 text-[#ff7a00] font-semibold">
                    ₹{item.product.price}
                  </td>

                  {/* Payment */}
                  <td className="p-4 text-[#1b263b]">
                    {item.paymentMethod}
                  </td>

                  {/* Qty */}
                  <td className="p-4 text-[#1b263b]">
                    {item.product.qty}
                  </td>

                  {/* Address */}
                  <td className="p-4 text-gray-600 text-sm">
                    {item.address}
                  </td>

                  {/* Status */}
                  <td className="p-4">
                    <Select
                      defaultValue={item.status}
                      style={{ width: 130 }}
                    >
                      <Select.Option value="pending">Pending</Select.Option>
                      <Select.Option value="processing">Processing</Select.Option>
                      <Select.Option value="dispatched">Dispatched</Select.Option>
                      <Select.Option value="delivered">Delivered</Select.Option>
                      <Select.Option value="cancelled">Cancelled</Select.Option>
                    </Select>
                  </td>

                  {/* Date */}
                  <td className="p-4 text-gray-500 text-sm">
                    {item.createdAt}
                  </td>

                  {/* Action */}
                  <td className="p-4">
                    <button className="px-3 py-1 text-sm bg-[#e7f1ff] text-[#0d3b66] rounded-md hover:bg-[#d0e7ff] transition">
                      <EyeFilled />
                    </button>
                  </td>

                </tr>
              ))}
            </tbody>

          </table>
        </div>

      </section>

    </div>
  )
}

export default Orders