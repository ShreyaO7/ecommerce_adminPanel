'use client'

import React, { useState } from 'react';
import { 
  Table, 
  Tag, 
  Button, 
  Card, 
  Row, 
  Col, 
  Statistic, 
  Input, 
  Space, 
  Tooltip 
} from 'antd';
import { 
  PlusOutlined, 
  SearchOutlined, 
  GiftOutlined, 
  PercentageOutlined, 
  ClockCircleOutlined,
  DeleteOutlined,
  EditOutlined
} from '@ant-design/icons';

const Coupons = () => {
  const [searchText, setSearchText] = useState('');

  const couponData = [
    {
      key: '1',
      code: 'WELCOME2026',
      type: 'Percentage',
      value: '20%',
      minOrder: '₹999',
      usage: '450/1000',
      status: 'Active',
      expiry: '2026-05-20',
    },
    {
      key: '2',
      code: 'FESTIVE500',
      type: 'Fixed Amount',
      value: '₹500',
      minOrder: '₹2,499',
      usage: '89/200',
      status: 'Expired',
      expiry: '2026-01-15',
    },
    {
      key: '3',
      code: 'FREESHIP',
      type: 'Free Shipping',
      value: '100%',
      minOrder: '₹499',
      usage: '1.2k/Unlimited',
      status: 'Active',
      expiry: '2026-12-31',
    },
  ];

  const columns = [
    {
      title: 'COUPON CODE',
      dataIndex: 'code',
      key: 'code',
      render: (text: string) => (
        <span className="font-mono font-bold text-[#0d3b66] bg-[#e7f1ff] px-3 py-1 rounded-lg border border-dashed border-[#cfe4ff]">
          {text}
        </span>
      ),
    },
    {
      title: 'DISCOUNT',
      dataIndex: 'value',
      key: 'value',
      render: (val: string, record: { key: string; code: string; type: string; value: string; minOrder: string; usage: string; status: string; expiry: string }) => (
        <div>
          <span className="font-bold text-[#1b263b]">{val}</span>
          <p className="text-[10px] text-gray-400">{record.type}</p>
        </div>
      )
    },
    {
      title: 'MIN. PURCHASE',
      dataIndex: 'minOrder',
      key: 'minOrder',
    },
    {
      title: 'USAGE (USED/TOTAL)',
      dataIndex: 'usage',
      key: 'usage',
    },
    {
      title: 'EXPIRY DATE',
      dataIndex: 'expiry',
      key: 'expiry',
      render: (date: string) => (
        <Space className="text-gray-500">
          <ClockCircleOutlined className="text-xs text-[#0d3b66]" />
          {date}
        </Space>
      )
    },
    {
      title: 'STATUS',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => (
        <Tag
          color={status === 'Active' ? 'blue' : 'orange'}
          className="rounded-full px-3 border-none font-medium"
        >
          {status.toUpperCase()}
        </Tag>
      ),
    },
    {
      title: 'ACTIONS',
      key: 'actions',
      render: () => (
        <Space>
          <Tooltip title="Edit">
            <Button 
              type="text" 
              icon={<EditOutlined className="text-gray-400 hover:text-[#0d3b66]" />} 
            />
          </Tooltip>
          <Tooltip title="Delete">
            <Button 
              type="text" 
              icon={<DeleteOutlined className="text-gray-400 hover:text-[#ff7a00]" />} 
            />
          </Tooltip>
        </Space>
      ),
    },
  ];

  return (
    <div className="animate-in fade-in duration-500">
      
      {/* HEADER SECTION */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h2 className="text-3xl font-black text-[#0d3b66] tracking-tight">
            Coupons & Offers
          </h2>
          <p className="text-gray-500 mt-1">
            Manage discount codes and promotional campaigns.
          </p>
        </div>

        <Button 
          type="primary" 
          size="large" 
          icon={<PlusOutlined />} 
          className="bg-[#ff7a00] hover:!bg-[#e56d00] border-none rounded-xl h-12 px-6 font-bold shadow-lg shadow-orange-100"
        >
          CREATE NEW COUPON
        </Button>
      </div>

      {/* STATS ROW */}
      <Row gutter={[24, 24]} className="mb-8">
        <Col xs={24} sm={8}>
          <Card className="rounded-3xl border-none shadow-sm bg-[#e7f1ff]">
            <Statistic 
              title={
                <span className="text-[#0d3b66] font-bold uppercase text-xs tracking-wider">
                  Active Coupons
                </span>
              } 
              value={12} 
              prefix={<PercentageOutlined className="mr-2 text-[#0d3b66]" />}
            />
          </Card>
        </Col>

        <Col xs={24} sm={8}>
          <Card className="rounded-3xl border-none shadow-sm bg-[#f1f7ff]">
            <Statistic 
              title={
                <span className="text-[#0d3b66] font-bold uppercase text-xs tracking-wider">
                  Total Redemptions
                </span>
              } 
              value={8432} 
              prefix={<GiftOutlined className="mr-2 text-[#ff7a00]" />}
            />
          </Card>
        </Col>

        <Col xs={24} sm={8}>
          <Card className="rounded-3xl border-none shadow-sm bg-[#fff3e6]">
            <Statistic 
              title={
                <span className="text-[#ff7a00] font-bold uppercase text-xs tracking-wider">
                  Revenue Saved
                </span>
              } 
              value={45200} 
              prefix={<span className="mr-1 font-sans text-lg text-[#ff7a00]">₹</span>}
            />
          </Card>
        </Col>
      </Row>

      {/* TABLE SECTION */}
      <Card className="rounded-3xl border-gray-100 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-gray-100 flex flex-col md:flex-row justify-between gap-4">
          <Input
            placeholder="Search by coupon code..."
            prefix={<SearchOutlined className="text-gray-400" />}
            className="max-w-md rounded-xl h-11 bg-[#f8f9fa] border-none"
            onChange={e => setSearchText(e.target.value)}
          />
          <Space>
             <Button className="rounded-xl font-medium border-[#e7f1ff] text-[#0d3b66] bg-[#f1f7ff]">
               Active
             </Button>
             <Button className="rounded-xl font-medium border-gray-200 text-gray-400">
               Scheduled
             </Button>
             <Button className="rounded-xl font-medium border-gray-200 text-gray-400">
               Expired
             </Button>
          </Space>
        </div>
        
        <Table 
          columns={columns} 
          dataSource={couponData} 
          pagination={{ pageSize: 5 }}
          className="admin-table px-2"
        />
      </Card>
    </div>
  );
};

export default Coupons;