'use client'

import React from 'react';
import { 
  Modal, 
  Form, 
  Input, 
  InputNumber, 
  Select, 
  DatePicker, 
  Switch, 
  Row, 
  Col, 
  Divider,
  Typography
} from 'antd';
import { 
  TagOutlined, 
  PercentageOutlined, 
  CalendarOutlined, 
  ShoppingCartOutlined,
  ThunderboltOutlined 
} from '@ant-design/icons';

const { Text } = Typography;
const { Option } = Select;

interface CreateCouponModalProps {
  visible: boolean;
  onCancel: () => void;
  onCreate: (values: Record<string, unknown>) => void;
}

const CreateCouponModal = ({ visible, onCancel, onCreate }: CreateCouponModalProps) => {
  const [form] = Form.useForm();

  const handleCreate = () => {
    form.validateFields().then((values) => {
      form.resetFields();
      onCreate(values);
    });
  };

  return (
    <Modal
      open={visible}
      title={
        <div className="flex items-center gap-2 pb-2">
          <div className="p-2 bg-orange-50 rounded-lg text-orange-500">
            <TagOutlined />
          </div>
          <div>
            <h3 className="text-lg font-bold text-gray-800 leading-tight">Create New Coupon</h3>
            <p className="text-[11px] text-gray-400 font-medium uppercase tracking-wider">Discount Campaign</p>
          </div>
        </div>
      }
      okText="CREATE COUPON"
      cancelText="CANCEL"
      onCancel={onCancel}
      onOk={handleCreate}
      width={650}
      centered
      className="custom-modal"
      okButtonProps={{ 
        className: "bg-black hover:!bg-gray-800 border-none h-11 px-8 rounded-xl font-bold" 
      }}
      cancelButtonProps={{ 
        className: "rounded-xl h-11 border-gray-200" 
      }}
    >
      <Divider className="my-2" />
      
      <Form
        form={form}
        layout="vertical"
        initialValues={{ status: true, discountType: 'percentage' }}
        className="mt-6"
      >
        <Row gutter={24}>
          {/* COUPON CODE */}
          <Col span={24}>
            <Form.Item
              name="code"
              label={<Text className="font-bold text-gray-700">COUPON CODE</Text>}
              rules={[{ required: true, message: 'Please enter coupon code' }]}
            >
              <Input 
                placeholder="e.g. SUMMER2026" 
                className="h-12 rounded-xl font-mono font-bold text-lg uppercase tracking-widest border-gray-200 focus:border-orange-500"
                prefix={<TagOutlined className="text-gray-300" />}
              />
            </Form.Item>
          </Col>

          {/* DISCOUNT TYPE & VALUE */}
          <Col span={12}>
            <Form.Item
              name="discountType"
              label={<Text className="font-bold text-gray-700">DISCOUNT TYPE</Text>}
            >
              <Select className="h-12 custom-select" size="large">
                <Option value="percentage">Percentage (%)</Option>
                <Option value="fixed">Fixed Amount (₹)</Option>
                <Option value="free_shipping">Free Shipping</Option>
              </Select>
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item
              name="discountValue"
              label={<Text className="font-bold text-gray-700">DISCOUNT VALUE</Text>}
              rules={[{ required: true }]}
            >
              <InputNumber 
                className="w-full h-12 rounded-xl flex items-center border-gray-200" 
                min={0}
                placeholder="0"
                prefix={<PercentageOutlined className="text-gray-300" />}
              />
            </Form.Item>
          </Col>

          {/* MIN PURCHASE & USAGE LIMIT */}
          <Col span={12}>
            <Form.Item
              name="minPurchase"
              label={<Text className="font-bold text-gray-700">MIN. PURCHASE (₹)</Text>}
            >
              <InputNumber 
                className="w-full h-12 rounded-xl flex items-center border-gray-200" 
                min={0}
                placeholder="999"
                prefix={<ShoppingCartOutlined className="text-gray-300" />}
              />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item
              name="usageLimit"
              label={<Text className="font-bold text-gray-700">TOTAL USAGE LIMIT</Text>}
            >
              <InputNumber 
                className="w-full h-12 rounded-xl flex items-center border-gray-200" 
                min={1}
                placeholder="1000"
                prefix={<ThunderboltOutlined className="text-gray-300" />}
              />
            </Form.Item>
          </Col>

          {/* EXPIRY DATE & STATUS */}
          <Col span={12}>
            <Form.Item
              name="expiryDate"
              label={<Text className="font-bold text-gray-700">EXPIRY DATE</Text>}
              rules={[{ required: true }]}
            >
              <DatePicker 
                className="w-full h-12 rounded-xl border-gray-200" 
                format="YYYY-MM-DD"
                suffixIcon={<CalendarOutlined className="text-gray-400" />}
              />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item
              name="status"
              label={<Text className="font-bold text-gray-700">STATUS</Text>}
              valuePropName="checked"
            >
              <div className="h-12 flex items-center gap-3 bg-gray-50 px-4 rounded-xl border border-gray-100">
                <Switch defaultChecked />
                <Text className="text-sm font-medium text-gray-500">Enable this coupon</Text>
              </div>
            </Form.Item>
          </Col>
        </Row>
      </Form>

      <style jsx global>{`
        .custom-modal .ant-modal-content {
          border-radius: 24px !important;
          padding: 24px !important;
        }
        .custom-select .ant-select-selector {
          border-radius: 12px !important;
          height: 48px !important;
          display: flex !important;
          align-items: center !important;
          border-color: #e5e7eb !important;
        }
        .ant-picker:hover, .ant-input-number:hover {
          border-color: #f97316 !important;
        }
      `}</style>
    </Modal>
  );
};

export default CreateCouponModal;
