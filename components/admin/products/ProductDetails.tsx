'use client'

import { Skeleton, Result } from 'antd'
import useSWR from 'swr'
import fetcher from '@/app/lib/fetcher'
import priceCalculate from '@/app/lib/price-calculate'

const ProductDetails = ({ id }: { id: string }) => {
  const { data: product, error, isLoading } = useSWR(`/api/user/product/${id}`, fetcher)

  if (isLoading) return <Skeleton active />
  if (error || !product) return <Result status="warning" title="Product not found" />

  const finalPrice = priceCalculate(product.price, product.discount)

  return (
    <div className="p-6 bg-[#f8f9fa] min-h-screen">

      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-[#0d3b66]">
          Product Details
        </h1>
      </div>

      <div className="grid grid-cols-2 gap-6">

        {/* Product Image */}
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
          <img
            src={`/${product.image}`}
            alt={product.title}
            className="w-full h-[350px] object-cover rounded-xl"
          />
        </div>

        {/* Product Info */}
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">

          <h2 className="text-xl font-semibold text-[#1b263b] mb-2">
            {product.title}
          </h2>

          <p className="text-gray-600 mb-4">
            {product.description}
          </p>

          <div className="space-y-3">

            <p>
              <span className="font-semibold text-[#0d3b66]">
                Price:
              </span>{" "}
              ₹{product.price}
            </p>

            <p>
              <span className="font-semibold text-[#0d3b66]">
                Discount:
              </span>{" "}
              {product.discount}%
            </p>

            <p>
              <span className="font-semibold text-[#0d3b66]">
                Final Price:
              </span>{" "}
              ₹{finalPrice}
            </p>

            <p>
              <span className="font-semibold text-[#0d3b66]">
                Quantity:
              </span>{" "}
              {product.quantity}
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
              {product.quantity}
            </p>
          </div>

          <div className="bg-[#e7f1ff] p-4 rounded-lg">
            <p className="text-sm text-gray-600">
              Sold
            </p>
            <p className="text-xl font-bold">
              {product.sold ?? 0}
            </p>
          </div>

          <div className="bg-[#e7f1ff] p-4 rounded-lg">
            <p className="text-sm text-gray-600">
              Remaining
            </p>
            <p className="text-xl font-bold">
              {product.quantity - (product.sold ?? 0)}
            </p>
          </div>

        </div>

      </div>

    </div>
  )
}

export default ProductDetails
