'use client'

import React from 'react';
import { Card, Button, Tag, Space, Typography, Row, Col } from 'antd';
import { 
  EditOutlined, 
  FileTextOutlined, 
  SafetyCertificateOutlined, 
  EyeOutlined,
  ClockCircleOutlined,
  HistoryOutlined
} from '@ant-design/icons';

const { Title, Text } = Typography;

const LegalPage = () => {
  const legalPages = [
    {
      id: 1,
      title: 'Privacy Policy',
      description: 'Manage privacy policy content displayed to customers and parents in the app. This covers data collection and usage.',
      lastUpdated: 'January 15, 2025',
      status: 'Active',
      icon: <SafetyCertificateOutlined className="text-2xl text-teal-500" />
    },
    {
      id: 2,
      title: 'Terms of Service',
      description: 'Manage terms of service content displayed to users. Includes user agreements, rules, and legal obligations.',
      lastUpdated: 'January 10, 2025',
      status: 'Active',
      icon: <FileTextOutlined className="text-2xl text-blue-500" />
    },
    {
      id: 3,
      title: 'Refund & Return Policy',
      description: 'Define the rules for product returns, exchange timelines, and refund processing for your e-commerce store.',
      lastUpdated: 'February 02, 2026',
      status: 'Draft',
      icon: <HistoryOutlined className="text-2xl text-orange-500" />
    }
  ];

  return (
    <div className="p-2 animate-in fade-in duration-700">
      {/* SECTION HEADER */}
      <div className="mb-8 flex justify-between items-end">
        <div>
          <Title level={2} className="!mb-1 !font-black tracking-tight text-gray-800">
            Legal Pages Management
          </Title>
          <Text className="text-gray-400">Configure and update your store's legal compliance documents.</Text>
        </div>
        <Button icon={<HistoryOutlined />} className="rounded-xl font-medium border-gray-200">
          View Change Log
        </Button>
      </div>

      <Row gutter={[0, 20]}>
        {legalPages.map((page) => (
          <Col span={24} key={page.id}>
            <Card 
              className="rounded-3xl border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden"
              bodyStyle={{ padding: '24px' }}
            >
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                
                {/* LEFT SIDE: ICON & TEXT */}
                <div className="flex items-start gap-5 flex-1">
                  <div className="p-4 bg-gray-50 rounded-2xl">
                    {page.icon}
                  </div>
                  <div>
                    <div className="flex items-center gap-3 mb-1">
                      <Title level={4} className="!mb-0 !font-bold text-gray-800">
                        {page.title}
                      </Title>
                      <Tag color={page.status === 'Active' ? 'green' : 'orange'} className="rounded-full px-3 border-none font-medium">
                        {page.status}
                      </Tag>
                    </div>
                    <Text className="text-gray-500 block mb-3 max-w-2xl leading-relaxed">
                      {page.description}
                    </Text>
                    <div className="flex items-center gap-2 text-xs text-gray-400 font-medium uppercase tracking-wider">
                      <ClockCircleOutlined />
                      Last updated: <span className="text-gray-600">{page.lastUpdated}</span>
                    </div>
                  </div>
                </div>

                {/* RIGHT SIDE: ACTIONS */}
                <Space size="middle" className="w-full md:w-auto justify-end">
                  {/* <Button 
                    icon={<EyeOutlined />} 
                    className="rounded-xl h-11 px-5 border-gray-200 font-semibold hover:!text-teal-500 hover:!border-teal-500"
                  >
                    Preview
                  </Button> */}
                  <Button 
                    type="primary"
                    icon={<EditOutlined />} 
                    className=" hover:!bg-[#1ea8a1] border-none rounded-xl h-11 px-8 font-bold shadow-lg shadow-teal-50/50"
                  >
                    EDIT CONTENT
                  </Button>
                </Space>

              </div>
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  );
};

export default LegalPage;
