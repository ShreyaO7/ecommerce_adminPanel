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

  const balanceData = [
    { month: 'Jan', value: 25, type: 'Income' }, { month: 'Jan', value: 12, type: 'Expense' },
    { month: 'Feb', value: 40, type: 'Income' }, { month: 'Feb', value: 40, type: 'Expense' },
    { month: 'Mar', value: 28, type: 'Income' }, { month: 'Mar', value: 15, type: 'Expense' },
    { month: 'Apr', value: 42, type: 'Income' }, { month: 'Apr', value: 40, type: 'Expense' },
    { month: 'May', value: 20, type: 'Income' }, { month: 'May', value: 10, type: 'Expense' },
    { month: 'Jun', value: 48, type: 'Income' }, { month: 'Jun', value: 50, type: 'Expense' },
  ];

  const chartConfig = {
    data: balanceData,
    isStack: true,
    xField: 'month',
    yField: 'value',
    seriesField: 'type',
    color: ['#0d3b66', '#e5e7eb'], // Blue Trust + Soft Grey
    columnStyle: { radius: [6, 6, 0, 0] },
    legend: { position: 'top-right' },
  };

  const columns = [
    {
      title: 'ORDER ID',
      dataIndex: 'id',
      render: (text: string) => <span className="font-bold text-[#0d3b66]">{text}</span>,
    },
    {
      title: 'CUSTOMER',
      dataIndex: 'customer',
    },
    {
      title: 'STATUS',
      dataIndex: 'status',
      render: (status: string) => (
        <Tag 
          color={status === 'Completed' ? 'blue' : 'orange'} 
          className="rounded-full px-4 border-none font-medium"
        >
          {status}
        </Tag>
      ),
    },
    {
      title: 'TOTAL',
      dataIndex: 'total',
      className: 'font-semibold text-[#ff7a00]',
    },
  ];

  const orderData = [
    { key: '1', id: '#ORD-9921', customer: 'Aryan Khan', status: 'Pending', total: '₹2,499' },
    { key: '2', id: '#ORD-9922', customer: 'Sanya Malhotra', status: 'Completed', total: '₹5,999' },
    { key: '3', id: '#ORD-9923', customer: 'Rohan Mehra', status: 'Completed', total: '₹1,200' },
  ];

  return (
    <div className="animate-in fade-in duration-500">

      {/* HEADER */}
      <div className="mb-8">
        <h2 className="text-3xl font-black text-[#0d3b66] tracking-tight">
          Overview
        </h2>
        <p className="text-gray-500">
          Welcome back, Shreya! Here's what's happening with your store today.
        </p>
      </div>

      {/* ANALYTICS CARDS */}
      <Row gutter={[24, 24]} className="mb-8">

        {/* Revenue */}
        <Col xs={24} sm={12} lg={6}>
          <Card className="rounded-3xl border-none shadow-sm bg-[#0d3b66] hover:shadow-md transition-all">
            <Statistic
              title={<span className="text-gray-400 text-md font-medium">Total Revenue</span>}
              value={842500}
              prefix={<DollarOutlined />}
              valueStyle={{ color: '#fff', fontWeight: '900' }}
            />
            <div className="mt-2 text-[#0d3b66] text-md flex items-center gap-1">
              <ArrowUpOutlined /> 14.5% <span className="opacity-60 text-[#0d3b66]!">vs last month</span>
            </div>
          </Card>
        </Col>

        {/* Orders */}
        <Col xs={24} sm={12} lg={6}>
          <Card className="rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-all">
            <Statistic
              title={<span className="text-gray-400 font-medium">Orders</span>}
              value={128}
              prefix={<ShoppingOutlined className="text-[#0d3b66]" />}
              valueStyle={{ color: '#1b263b', fontWeight: '900' }}
            />
            <Progress percent={70} size="small" strokeColor="#0d3b66" showInfo={false} className="mt-2" />
          </Card>
        </Col>

        {/* Visitors */}
        <Col xs={24} sm={12} lg={6}>
          <Card className="rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-all">
            <Statistic
              title={<span className="text-gray-400 font-medium">Visitors</span>}
              value={15400}
              prefix={<UserOutlined className="text-[#ff7a00]" />}
              valueStyle={{ color: '#1b263b', fontWeight: '900' }}
            />
            <div className="mt-2 text-[#ff7a00] text-xs font-bold">
              +2.4k today
            </div>
          </Card>
        </Col>

        {/* Performance */}
        <Col xs={24} sm={12} lg={6}>
          <Card className="rounded-3xl border-none shadow-sm bg-[#fff3e6] hover:shadow-md transition-all">
            <Statistic
              title={<span className="text-[#ff7a00] font-medium">Store Performance</span>}
              value={98.2}
              suffix="%"
              prefix={<ThunderboltOutlined className="text-[#ff7a00]" />}
              valueStyle={{ color: '#ff7a00', fontWeight: '900' }}
            />
            <p className="text-xs mt-2 text-gray-500 italic">
              Excellent condition
            </p>
          </Card>
        </Col>

      </Row>

      {/* RECENT ORDERS + TARGET */}
      <Row gutter={[24, 24]}>

        <Col xs={24} lg={16}>
          <div className="bg-white p-1 rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="px-6 py-4 flex justify-between items-center border-b border-gray-100">
              <h3 className="text-lg font-bold text-[#0d3b66]">
                Recent Orders
              </h3>
              <Button type="link" className="text-[#ff7a00] font-bold">
                View All
              </Button>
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
          <Card 
            title={<span className="text-[#0d3b66] font-bold">Sales Target</span>} 
            className="rounded-3xl border-gray-100 shadow-sm h-full"
          >
            <div className="flex flex-col items-center justify-center py-4">
              <Progress 
                type="dashboard" 
                percent={75} 
                strokeColor="#ff7a00"
                strokeWidth={10}
                gapDegree={30}
              />
              <div className="text-center mt-4">
                <p className="text-gray-400 text-sm">Monthly Goal</p>
                <h4 className="text-xl font-bold text-[#0d3b66]">
                  ₹7,50,000 / ₹10,00,000
                </h4>
              </div>
            </div>
          </Card>
        </Col>

      </Row>

      {/* BALANCE CHART */}
      <Row gutter={[24, 24]} className="mt-8">
        <Col span={24}>
          <Card className="rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h3 className="text-xl font-bold text-[#0d3b66]">
                  Balance Statistics
                </h3>
                <p className="text-gray-400 text-sm mt-1">
                  <span className="text-[#ff7a00] font-semibold">
                    (+43% Income | +12% Expense)
                  </span> than last year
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