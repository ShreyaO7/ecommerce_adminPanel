'use client'

import React from 'react';
import { Row, Col, Card, Statistic, Table, Tag, Progress, Button, Select } from 'antd';
import { Column } from '@ant-design/plots';
import { 
  ArrowUpOutlined, 
  ShoppingOutlined, 
  UserOutlined, 
  DollarOutlined, 
  ThunderboltOutlined 
} from '@ant-design/icons';

const Dashboard = () => {
  // 1. Chart Data (Image ke mutabiq)
  const balanceData = [
    { month: 'Jan', value: 25, type: 'Income' }, { month: 'Jan', value: 12, type: 'Expense' },
    { month: 'Feb', value: 40, type: 'Income' }, { month: 'Feb', value: 40, type: 'Expense' },
    { month: 'Mar', value: 28, type: 'Income' }, { month: 'Mar', value: 15, type: 'Expense' },
    { month: 'Apr', value: 42, type: 'Income' }, { month: 'Apr', value: 40, type: 'Expense' },
    { month: 'May', value: 20, type: 'Income' }, { month: 'May', value: 10, type: 'Expense' },
    { month: 'Jun', value: 48, type: 'Income' }, { month: 'Jun', value: 50, type: 'Expense' },
    { month: 'Jul', value: 38, type: 'Income' }, { month: 'Jul', value: 38, type: 'Expense' },
    { month: 'Aug', value: 24, type: 'Income' }, { month: 'Aug', value: 12, type: 'Expense' },
    { month: 'Sep', value: 40, type: 'Income' }, { month: 'Sep', value: 38, type: 'Expense' },
    { month: 'Oct', value: 15, type: 'Income' }, { month: 'Oct', value: 8, type: 'Expense' },
  ];
  // 2. Chart Configuration
  const chartConfig = {
    data: balanceData,
    isStack: true,
    xField: 'month',
    yField: 'value',
    seriesField: 'type',
    color: ['#3a8a64', '#e5e7eb'], // Dark Green and Light Grey
    columnStyle: {
      radius: [4, 4, 0, 0],
    },
    legend: {
      position: 'top-right',
      marker: { symbol: 'square' }
    },
    yAxis: {
      grid: { line: { style: { stroke: '#eee', lineDash: [4, 5] } } }
    }
  };
    
  // Order Table Data
  const columns = [
    {
      title: 'ORDER ID',
      dataIndex: 'id',
      render: (text) => <span className="font-bold text-gray-700">{text}</span>,
    },
    {
      title: 'CUSTOMER',
      dataIndex: 'customer',
    },
    {
      title: 'STATUS',
      dataIndex: 'status',
      render: (status) => (
        <Tag color={status === 'Completed' ? 'green' : 'orange'} className="rounded-full px-4 border-none font-medium">
          {status}
        </Tag>
      ),
    },
    {
      title: 'TOTAL',
      dataIndex: 'total',
      className: 'font-semibold',
    },
  ];

  const orderData = [
    { key: '1', id: '#ORD-9921', customer: 'Aryan Khan', status: 'Pending', total: '₹2,499' },
    { key: '2', id: '#ORD-9922', customer: 'Sanya Malhotra', status: 'Completed', total: '₹5,999' },
    { key: '3', id: '#ORD-9923', customer: 'Rohan Mehra', status: 'Completed', total: '₹1,200' },
  ];

  return (
    <div className="animate-in fade-in duration-500">
      {/* 1. WELCOME SECTION */}
      <div className="mb-8">
        <h2 className="text-3xl font-black text-gray-900 tracking-tight">Overview</h2>
        <p className="text-gray-500">Welcome back, Shreya! Here's what's happening with your store today.</p>
      </div>

      {/* 2. TOP ANALYTICS CARDS */}
      <Row gutter={[24, 24]} className="mb-8">
        <Col xs={24} sm={12} lg={6}>
          <Card className="rounded-3xl border-none shadow-sm hover:shadow-md transition-all bg-gradient-to-br from-orange-500 to-orange-600">
            <Statistic
              title={<span className="text-orange-100 opacity-90 font-medium">Total Revenue</span>}
              value={842500}
              prefix={<DollarOutlined />}
              valueStyle={{ color: '#fff', fontWeight: '900' }}
            />
            <div className="mt-2 text-orange-100 text-xs flex items-center gap-1">
              <ArrowUpOutlined /> 14.5% <span className="opacity-60">vs last month</span>
            </div>
          </Card>
        </Col>

        <Col xs={24} sm={12} lg={6}>
          <Card className="rounded-3xl border-none shadow-sm hover:shadow-md transition-all">
            <Statistic
              title={<span className="text-gray-400 font-medium">Orders</span>}
              value={128}
              prefix={<ShoppingOutlined className="text-blue-500" />}
              valueStyle={{ color: '#1f2937', fontWeight: '900' }}
            />
            <Progress percent={70} size="small" strokeColor="#3b82f6" showInfo={false} className="mt-2" />
          </Card>
        </Col>

        <Col xs={24} sm={12} lg={6}>
          <Card className="rounded-3xl border-none shadow-sm hover:shadow-md transition-all">
            <Statistic
              title={<span className="text-gray-400 font-medium">Visitors</span>}
              value={15400}
              prefix={<UserOutlined className="text-purple-500" />}
              valueStyle={{ color: '#1f2937', fontWeight: '900' }}
            />
            <div className="mt-2 text-green-500 text-xs font-bold">+2.4k today</div>
          </Card>
        </Col>

        <Col xs={24} sm={12} lg={6}>
          <Card className="rounded-3xl border-none shadow-sm hover:shadow-md transition-all bg-indigo-900">
            <Statistic
              title={<span className="text-indigo-200 font-medium">Store Performance</span>}
              value={98.2}
              suffix="%"
              prefix={<ThunderboltOutlined className="text-yellow-400" />}
              valueStyle={{ color: '#fff', fontWeight: '900' }}
            />
            <p className="text-indigo-300 text-[10px] mt-2 italic">Excellent condition</p>
          </Card>
        </Col>
      </Row>

      {/* 3. RECENT ORDERS & SUMMARY */}
      <Row gutter={[24, 24]}>
        <Col xs={24} lg={16}>
          <div className="bg-white p-1 rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="px-6 py-4 flex justify-between items-center border-b border-gray-50">
              <h3 className="text-lg font-bold text-gray-800">Recent Orders</h3>
              <Button type="link" className="text-orange-500 font-bold">View All</Button>
            </div>
            <Table 
              columns={columns} 
              dataSource={orderData} 
              pagination={false} 
              className="px-2"
            />
          </div>
        </Col>

        <Col xs={24} lg={8}>
          <Card title="Sales Target" className="rounded-3xl border-gray-100 shadow-sm h-full">
            <div className="flex flex-col items-center justify-center py-4">
              <Progress 
                type="dashboard" 
                percent={75} 
                strokeColor="#f97316" 
                strokeWidth={10}
                gapDegree={30}
              />
              <div className="text-center mt-4">
                <p className="text-gray-400 text-sm">Monthly Goal</p>
                <h4 className="text-xl font-bold text-gray-800">₹7,50,000 / ₹10,00,000</h4>
              </div>
            </div>
          </Card>
        </Col>
      </Row>
      {/* BALANCE STATISTICS CHART (New Row 3) */}
      <Row gutter={[24, 24]}>
        <Col span={24}>
          <Card className="rounded-3xl border-none shadow-sm overflow-hidden">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h3 className="text-xl font-bold text-gray-800">Balance Statistics</h3>
                <p className="text-gray-400 text-sm mt-1">
                  <span className="text-green-600 font-semibold">(+43% Income | +12% Expense)</span> than last year
                </p>
              </div>
              <Select defaultValue="Year" style={{ width: 100 }} className="rounded-lg" />
            </div>
            
            <div style={{ height: 350 }}>
              <Column {...chartConfig} />
            </div>
          </Card>
        </Col>
      </Row>
    
    </div>
  );
};

export default Dashboard;