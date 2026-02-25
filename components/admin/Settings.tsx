'use client'

import React from 'react';
import { 
  Tabs, 
  Card, 
  Input, 
  Button, 
  Switch, 
  Select, 
  Upload, 
  Typography, 
  Space, 
  Divider 
} from 'antd';
import { 
  SettingOutlined, 
  GlobalOutlined, 
  CreditCardOutlined, 
  BellOutlined, 
  SafetyOutlined, 
  UploadOutlined,
  SaveOutlined
} from '@ant-design/icons';

const { Title, Text } = Typography;
const { Option } = Select;

const Settings = () => {
  
  // 1. General Settings Component
  const GeneralSettings = () => (
    <div className="space-y-6">
      <Card title="Store Profile" className="rounded-2xl border-gray-100 shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Text className="font-semibold">Store Name</Text>
            <Input defaultValue="Pop Culture Store" className="h-11 rounded-xl" />
          </div>
          <div className="space-y-2">
            <Text className="font-semibold">Support Email</Text>
            <Input defaultValue="support@popculture.com" className="h-11 rounded-xl" />
          </div>
          <div className="md:col-span-2 space-y-2">
            <Text className="font-semibold">Store Logo</Text>
            <Upload listType="picture" maxCount={1}>
              <Button icon={<UploadOutlined />} className="rounded-xl h-11">Click to Upload</Button>
            </Upload>
          </div>
        </div>
      </Card>

      <Card title="Regional Settings" className="rounded-2xl border-gray-100 shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Text className="font-semibold">Currency</Text>
            <Select defaultValue="INR" className="w-full h-11" dropdownClassName="rounded-xl">
              <Option value="INR">Indian Rupee (₹)</Option>
              <Option value="USD">US Dollar ($)</Option>
            </Select>
          </div>
          <div className="space-y-2">
            <Text className="font-semibold">Timezone</Text>
            <Select defaultValue="IST" className="w-full h-11">
              <Option value="IST">(GMT+05:30) India Standard Time</Option>
            </Select>
          </div>
        </div>
      </Card>
    </div>
  );

  // 2. Payment Settings Component
  const PaymentSettings = () => (
    <div className="space-y-6">
      <Card className="rounded-2xl border-gray-100 shadow-sm">
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center gap-4">
            <img src="https://img.icons8.com/color/48/000000/razorpay.png" alt="Razorpay" className="h-8" />
            <div>
              <Title level={5} className="!mb-0">Razorpay Payment Gateway</Title>
              <Text className="text-gray-400 text-xs">Accept UPI, Cards, and Netbanking</Text>
            </div>
          </div>
          <Switch defaultChecked />
        </div>
        <Divider />
        <div className="space-y-4">
          <div className="space-y-1">
            <Text className="text-xs font-bold text-gray-400 uppercase">Key ID</Text>
            <Input.Password placeholder="rzp_live_xxxxxxxxxxxx" className="h-11 rounded-xl" />
          </div>
          <div className="space-y-1">
            <Text className="text-xs font-bold text-gray-400 uppercase">Key Secret</Text>
            <Input.Password placeholder="••••••••••••••••" className="h-11 rounded-xl" />
          </div>
        </div>
      </Card>

      <Card className="rounded-2xl border-gray-100 shadow-sm">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-gray-100 rounded-xl"><CreditCardOutlined /></div>
            <div>
              <Title level={5} className="!mb-0">Cash on Delivery (COD)</Title>
              <Text className="text-gray-400 text-xs">Allow customers to pay upon delivery</Text>
            </div>
          </div>
          <Switch />
        </div>
      </Card>
    </div>
  );

  const items = [
    {
      key: '1',
      label: <span className="px-4 py-2 flex items-center gap-2"><SettingOutlined /> General</span>,
      children: <GeneralSettings />,
    },
    {
      key: '2',
      label: <span className="px-4 py-2 flex items-center gap-2"><GlobalOutlined /> SEO & Meta</span>,
      children: <div className="p-10 text-center text-gray-400">SEO Configuration Coming Soon...</div>,
    },
    {
      key: '3',
      label: <span className="px-4 py-2 flex items-center gap-2"><CreditCardOutlined /> Payments</span>,
      children: <PaymentSettings />,
    },
    {
      key: '4',
      label: <span className="px-4 py-2 flex items-center gap-2"><BellOutlined /> Notifications</span>,
      children: <div className="p-10 text-center text-gray-400">Email & SMS Templates...</div>,
    },
    {
      key: '5',
      label: <span className="px-4 py-2 flex items-center gap-2"><SafetyOutlined /> Security</span>,
      children: <div className="p-10 text-center text-gray-400">API Keys & 2FA Settings...</div>,
    },
  ];

  return (
    <div className="max-w-6xl animate-in fade-in duration-700">
      {/* HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <Title level={2} className="!mb-1 !font-black tracking-tight text-gray-800">Settings</Title>
          <Text className="text-gray-400">Manage your store's global configuration and preferences.</Text>
        </div>
        <Button 
          type="primary" 
          icon={<SaveOutlined />} 
          className="bg-black hover:!bg-gray-800 border-none h-12 px-8 rounded-2xl font-bold shadow-lg"
        >
          SAVE ALL CHANGES
        </Button>
      </div>

      {/* TABS SETTINGS */}
      <div className="bg-white rounded-[32px] p-2 shadow-sm border border-gray-100 overflow-hidden">
        <Tabs
          defaultActiveKey="1"
          tabPosition="left"
          items={items}
          className="settings-tabs"
          style={{ minHeight: '600px' }}
        />
      </div>

      <style jsx global>{`
        .settings-tabs .ant-tabs-nav {
          background: #fbfbfb;
          border-radius: 24px;
          margin: 12px !important;
          padding: 12px 0;
          width: 250px;
        }
        .settings-tabs .ant-tabs-tab {
          margin: 4px 12px !important;
          border-radius: 12px !important;
          transition: all 0.3s;
        }
        .settings-tabs .ant-tabs-tab-active {
          background: white !important;
          box-shadow: 0 4px 12px rgba(0,0,0,0.05);
        }
        .settings-tabs .ant-tabs-tab-active .ant-tabs-tab-btn {
          color: black !important;
          font-weight: 700 !important;
        }
        .settings-tabs .ant-tabs-ink-bar {
          display: none;
        }
        .settings-tabs .ant-tabs-content-holder {
          padding: 24px 40px;
        }
      `}</style>
    </div>
  );
};

export default Settings;