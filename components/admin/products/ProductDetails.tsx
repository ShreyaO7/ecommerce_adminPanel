
import { Button } from 'antd'
const ProductDetails = ({ params }: { params: { id: string }}) => {
  const { id } = params;

    //   const finalPrice =
    // item.price - (item.price * item.discount) / 100
  return (
<>
 
    <div className="p-6 bg-[#f8f9fa] min-h-screen">

      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-[#0d3b66]">
          Product Details
        </h1>

        {/* <div className="flex gap-3">
          <button className="bg-[#ff7a00] text-white px-4 py-2 rounded-lg">
            <EditOutlined /> Edit
          </button>

          <button className="bg-red-500 text-white px-4 py-2 rounded-lg">
            <DeleteOutlined /> Delete
          </button>
        </div> */}
      </div>

      <div className="grid grid-cols-2 gap-6">

        {/* Product Image */}
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">

          <img
            src="https://images.unsplash.com/photo-1511485977113-f34c92461ad9?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2070&q=80"
            alt="product"
            className="w-full h-[350px] object-cover rounded-xl"
          />

        </div>

        {/* Product Info */}
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">

          <h2 className="text-xl font-semibold text-[#1b263b] mb-2">
          TITLE
          </h2>

          <p className="text-gray-600 mb-4">
          DESCRIPTION
          </p>

          <div className="space-y-3">

            <p>
              <span className="font-semibold text-[#0d3b66]">
                Price:
              </span>{" "}
              ₹2000
            </p>

            <p>
              <span className="font-semibold text-[#0d3b66]">
                Discount:
              </span>{" "}
             10%
            </p>

            <p>
              <span className="font-semibold text-[#0d3b66]">
                Final Price:
              </span>{" "}
              ₹1800
            </p>

            <p>
              <span className="font-semibold text-[#0d3b66]">
                Quantity:
              </span>{" "}
           200
            </p>

          </div>

        </div>

      </div>

      {/* Inventory Section */}

      <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm mt-6">

        <h2 className="text-lg font-semibold text-[#0d3b66] mb-4">
          Inventory Details
        </h2>

        <div className="grid grid-cols-3 gap-4">

          <div className="bg-[#e7f1ff] p-4 rounded-lg">
            <p className="text-sm text-gray-600">
              Total Stock
            </p>
            <p className="text-xl font-bold">
              200
            </p>
          </div>

          <div className="bg-[#e7f1ff] p-4 rounded-lg">
            <p className="text-sm text-gray-600">
              Sold
            </p>
            <p className="text-xl font-bold">
              12
            </p>
          </div>

          <div className="bg-[#e7f1ff] p-4 rounded-lg">
            <p className="text-sm text-gray-600">
              Remaining
            </p>
            <p className="text-xl font-bold">
            10
            </p>
          </div>

        </div>

      </div>

    </div>
</>
  )
}

export default ProductDetails

