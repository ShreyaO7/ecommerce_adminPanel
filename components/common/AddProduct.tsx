import fetcher from '@/app/lib/fetcher'
import { PlusOutlined } from '@ant-design/icons'
import { Form, Input, Upload } from 'antd'
import { InputNumber } from "antd"
import useSWR from 'swr'

interface AddProductProps {
  showModal: boolean
  setShowModal: (value: boolean) => void
  handleAddProduct: (values: any) => void
}

const AddProduct = ({
  showModal,
  setShowModal,
  handleAddProduct
}: AddProductProps) => {
   // use to reset the form in ant d, issi formProduct ki help se form ko reset krte h 
  const [formProduct] = Form.useForm() 
 
 
const handleCloseModal = () => {
    setShowModal(false)
    formProduct.resetFields()
  }

  if (!showModal) return null

  return (
//   <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
<div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-[2000]">
  <div className="bg-white w-[85%] max-w-3xl max-h-[90vh] rounded-2xl shadow-2xl overflow-hidden">

    {/* HEADER */}
    <div className="px-8 py-5 border-b border-gray-100 flex justify-between items-center bg-[#0d3b66]">
      <h3 className="text-xl font-semibold text-white">
        Add Product
      </h3>
      <button
        onClick={() => handleCloseModal()}
        className="text-white text-lg hover:opacity-70"
      >
        ✕
      </button>
    </div>

    {/* BODY */}
    <div className="px-8 py-6 max-h-[75vh] overflow-y-auto">

      <Form layout="vertical" onFinish={handleAddProduct} form={formProduct}>

        {/* Row 1 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Form.Item
            label="Product Name"
            name="productName"
            rules={[{ required: true }]}
          >
            <Input placeholder="Enter product name" size="large" />
          </Form.Item>

            <Form.Item
            label="Quantity"
            name="quantity"
            rules={[{ required: true }]}
          >
            <Input type="number" size="large" />
          </Form.Item>

        
        </div>

        {/* Description */}
        <Form.Item
          label="Product Description"
          name="productDescription"
        >
          <Input.TextArea rows={4} placeholder="Enter product description" />
        </Form.Item>

        {/* Row 2 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Form.Item
            label="Product Price"
            name="productPrice"
            rules={[{ required: true }]}
          >
       <InputNumber className="w-[50]" size="large" />
</Form.Item>


          <Form.Item
            label="Discount (%)"
            name="discount"
            
          >
     <InputNumber className="w-full" size="large" />
</Form.Item>
        </div>

        {/* Row 3 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* <Form.Item
            label="Product Price"
            name="productPrice"
            rules={[{ required: true }]}
          >
            <Input type="number" size="large" />
          </Form.Item> */}

        
        </div>

        {/* IMAGE UPLOAD */}
  <Form.Item
  label="Product Image"
  name="Image"
  valuePropName="fileList"
  getValueFromEvent={(e) => {
    if (Array.isArray(e)) {
      return e;
    }
    return e?.fileList;
  }}
  rules={[{ required: true, message: "Please upload product image" }]}
>
  <Upload
    listType="picture-card"
    beforeUpload={() => false} // prevent auto upload
    maxCount={1}
  >
    <div>
      <PlusOutlined />
      <div style={{ marginTop: 8 }}>Upload</div>
    </div>
  </Upload>
</Form.Item>
     {/* FOOTER */}
    <div className="px-8 py-4 border-t border-gray-100 flex justify-end gap-4 bg-gray-50">
      <button
        type="button"
        onClick={() => setShowModal(false)}
        className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-100 transition"
      >
        Cancel
      </button>

      <button
        type="submit"
        onClick={() => document.querySelector('form')?.dispatchEvent(new Event('submit', { cancelable: true, bubbles: true }))}
        className="px-8 py-2 bg-[#ff7a00] hover:bg-[#e56d00] text-white rounded-lg font-medium shadow-md transition"
      >
        Save Product
      </button>
    </div>

      </Form>
    </div>

   
  </div>
</div>
  )
}

export default AddProduct