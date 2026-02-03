'use client'
import React from 'react'
import { Table, Skeleton, Avatar, Select } from 'antd'
import { title } from 'process'

const data = [
  {
    "orderId": "ORD1001",
    "userId": "USR001",
    "customerName": "Amit Sharma",
      "address": "123 Main street Mussorie uttarakhand",
    "product": {
      "productId": "P101",
      "productName": "Wireless Mouse",
      "qty": 1,
      "price": 799
    },
    "totalAmount": 799,
    "paymentMethod": "UPI",
    "status": "pending",
    "createdAt": "2026-01-20"
  },
  {
    "orderId": "ORD1002",
    "userId": "USR002",
    "customerName": "Neha Verma",
     "address": "123 Main street Mussorie uttarakhand",
    "product": {
      "productId": "P102",
      "productName": "Keyboard",
      "qty": 1,
      "price": 1499
    },
    "totalAmount": 1499,
    "paymentMethod": "Card",
    "status": "confirmed",
    "createdAt": "2026-01-21"
  },
  {
    "orderId": "ORD1003",
    "userId": "USR003",
    "customerName": "Rahul Singh",
     "address": "123 Main street Mussorie uttarakhand",
    "product": {
      "productId": "P104",
      "productName": "Headphones",
      "qty": 1,
      "price": 2499
    },
    "totalAmount": 2499,
    "paymentMethod": "COD",
    "status": "shipped",
    "createdAt": "2026-01-22"
  },
  {
    "orderId": "ORD1004",
    "userId": "USR004",
    "customerName": "Pooja Mehta",
     "address": "123 Main street Mussorie uttarakhand",
    "product": {
      "productId": "P105",
      "productName": "Smart Watch",
      "qty": 1,
      "price": 3999
    },
    "totalAmount": 3999,
    "paymentMethod": "UPI",
    "status": "delivered",
    "createdAt": "2026-01-23"
  },
  {
    "orderId": "ORD1005",
    "userId": "USR005",
    "customerName": "Karan Patel",
     "address": "123 Main street Mussorie uttarakhand",
    "product": {
      "productId": "P106",
      "productName": "Bluetooth Speaker",
      "qty": 1,
      "price": 1999
    },
    "totalAmount": 1999,
    "paymentMethod": "Card",
    "status": "cancelled",
    "createdAt": "2026-01-24"
  }
]

const Orders = () => {
  const columns = [
    {
      title:"Customer",
      key:'customer',
       align: "left",
      render:()=>(
        <div className='flex gap-3'>
          <Avatar 
          size='large' 
          className='bg-pink-400!'
          
          >S
          </Avatar>
          <div className='flex flex-col '>
            <h1 className='font-semibold'>Shreya</h1>
            <label className='text-gray-500'>email@gmail.com</label>
          </div>
        </div>
      )
    },
    {
      title: "Product",
      key: "product",
       align: "left",
      render: (item: any) => (
        <label>{item.product.productName}</label>
      
      )
    },
    {
title:"Price",
key:"price",
 align: "left",
render:(item:any)=>(
  <label>${item.product.price}</label>
)
    },
    {
      title:"Payment",
      key:"payment",
       align: "left",
      render:(item:any)=>(
        <label>{item.paymentMethod}</label>
      )

    },
    {
      title:"Qty",
      key:"qty",
       align: "left",
      render:(item:any)=>(
        <label>{item.product.qty}</label>
      )
    },
    {

      title:"Address",
      key:"address",
       align: "left",
      render:(item:any)=>(
        <label>{item.address}</label>
      )
    },
    {
      title: "Status",
      key: "status",
       align: "left",
      render: () => (
        <Select placeholder="Status" style={{ width: 120 }}>
        <Select.Option value="Pending">Pending</Select.Option>
        <Select.Option value="processing">Processing</Select.Option>
        <Select.Option value="dispatched">Dispatched</Select.Option>
        <Select.Option value="delivered">Delivered</Select.Option>
        </Select>
      )
    },
    {
      title:"Date",
      key:"date",
       align: "left",
      render:(item:any)=>(
        <label>{(item.createdAt)}</label>
      )
    },
    
  ]


 return (
    <div>
        <Skeleton active />
        <Table
            columns={columns}
            dataSource={data}
            rowKey="orderId"
/>
        
    </div>
     
 )
}

export default Orders
