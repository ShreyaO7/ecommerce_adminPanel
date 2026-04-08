'use client'

import React, { useEffect, useState } from 'react'
import { Button, Form, Input, Pagination, Popconfirm, Result, Skeleton, UploadFile } from 'antd'
import { DeleteOutlined, DownloadOutlined, EditOutlined, EyeFilled, EyeOutlined, HeartOutlined, SearchOutlined } from '@ant-design/icons'
import AddProduct from '../../common/AddProduct';
import axios from 'axios';
import { message } from "antd";
import clientCatchError from '@/app/lib/client-catch-error';
import useSWR, { mutate } from 'swr';
import fetcher from '@/app/lib/fetcher';
import { useRouter } from "next/navigation";
import priceCalculate from '@/app/lib/price-calculate';





interface ProductFormValues{
  title: string
  description: string
  price: number
  discount: number
  quantity: number
  image: UploadFile[]
}


const Products = () => {
const[search, setSearch] = useState("")
const[debouncedSearch, setDebouncedSearch] = useState("")
  const [showModal, setShowModal] = useState(false)
  const[page, setPage] = useState(1)
  const[limit, setLimit] = useState(10)
const { data, isLoading, error } = useSWR(
  `/api/user/product?page=${page}&limit=${limit}&search=${debouncedSearch}`,
  fetcher
);
  console.log("get products DATA",data);

  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
      setPage(1);
    }, 600);
  
    return () => clearTimeout(timer);
  }, [search]);





//   const handleAddProduct = async(values: ProductFormValues) => {
//     try {
//          console.log(values)
//        if (values.Image?.file?.originFileObj) {
//   values.Image = values.Image.file.originFileObj
// }
//          const formData= new FormData()
//          for(let key in values){
//            formData.append(key, values[key])
//          }
//     //   formData.append("productName", values.productName)
//     //   formData.append("productDescription", values.productDescription)
//     //   formData.append("updatedPrice", String(values.updatedPrice))
//     //   formData.append("oldPrice", String(values.oldPrice))
//     //   formData.append("discount", String(values.discount))
//     //   formData.append("productPrice", String(values.productPrice))
//     //   formData.append("quantity", String(values.quantity))
//     //      // Image handle
//     //     if (values.Image) {
//     //   formData.append("Image", values.Image)
//     // }
//         await axios.post("/api/user/product", formData)
//         message.success("Product added successfully")
//     setShowModal(false)
      
//     }
//     catch (error) {
//       clientCatchError(error)
//       console.error(error)
      
//     }
 
//   }

const handleAddProduct = async (values: ProductFormValues) => {
  try {
    const formData = new FormData()

Object.entries(values).forEach(([key, value]) => {

  if (value === undefined || value === null) return

  if (key === "Image" && Array.isArray(value)) {
    formData.append("Image", value[0].originFileObj as File)
  } else {
    formData.append(key, String(value))
  }

})
  console.log("FORM VALUES:", values)

    const { data } = await axios.post("/api/user/product", formData,{
      headers: {
        "Content-Type": "multipart/form-data",
      },
    })

    console.log(data)
    message.success("Product added successfully")
    setShowModal(false)

  } catch (error) {
    clientCatchError(error)
  }
}
const onPaginate = (page: number) => {
  setPage(page)
  console.log(page)
}

if(isLoading){
  return <Skeleton active/>
}
if(error){
  return (
  <Result
    status="warning"
    title={error?.message}
    // extra={
    //   <Button type="primary" key="console">
    //     Go Console
    //   </Button>
    // }
  />
  )
}

const handleDelete = async (id: number) => {
  try {
    await axios.delete(`/api/user/product/${id}`)
    mutate(`/api/user/product?page=${page}&limit=${limit}`)
  console.log(id)
  } catch (error) {
    clientCatchError(error)
  }
}

const handleEdit = async (item: any) => {
  try {
    
    await axios.put(`/api/user/product/${item._id}`, item)
    mutate(`/api/user/product?page=${page}&limit=${limit}`)
    console.log(item)
  } catch (error) {
    clientCatchError(error)
  }
}
  return (
    <>
    <div className="p-6 bg-[#f8f9fa] min-h-screen">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-[#0d3b66] mb-6">
          Products Management
        </h1>
        <div className="flex items-center gap-3">
        <Input
         type="text"
         value={search}
         onChange={(e) => setSearch(e.target.value)}
         suffix={<SearchOutlined />}
         placeholder="Search"
          className="border border-gray-500  w-100 rounded-md px-3 py-3 mb-3"  />
          
       
        <button
          onClick={() => setShowModal(true)}
          className="bg-[#ff7a00] hover:bg-[#e56d00] text-white px-4 py-2 mb-3 rounded-lg text-sm font-medium transition"
        >
          + Add Product
        </button>
           <button
          onClick={() => setShowModal(true)}
          className="bg-[#ff7a00] hover:bg-[#e56d00] text-white px-4 py-2 mb-3 rounded-lg text-sm font-medium transition"
        >
          <DownloadOutlined/>&nbsp; Download CSV
        </button>
        </div>

      
      </div>

       <section className="bg-white rounded-2xl shadow-sm p-6 border border-gray-100">

        <div className="overflow-x-auto">
          <table className="min-w-[1100px] text-left border-collapse">

            <thead>
              <tr className="bg-[#e7f1ff] text-[#0d3b66] text-sm uppercase tracking-wider">
                <th className="p-4">Image</th>
                <th className="p-4">Title</th>
                <th className="p-4">Quantity</th>
                <th className="p-4"> Price</th>
                <th className="p-4">Discount(%)</th>
                <th className="p-4">Rating</th>
                <th className="p-4 text-center">Actions</th>
              </tr>
            </thead>

            <tbody>
              {
              data?.products?.map((item:any, index:number) => (
                <tr
                  key={index}
                  className="border-b border-gray-100 hover:bg-[#f1f7ff] transition"
                >
                  <td className="p-4">
                    <img
                      // src={item?.image}
                      src={`/${item?.image}`}
                      
                      alt={item.name}
                      className="w-14 h-14 object-cover rounded-lg"
                    />
                  </td>

                  <td className="p-4 font-medium text-[#1b263b]">
                    {item.title}
                  </td>

                  <td className="p-4 font-medium text-[#1b263b]">
                    {item.quantity}
                  </td>

                  <td className="p-4 text-[#0d3b66] font-semibold">
                    ₹{priceCalculate(item.price, item.discount)}
                <del className="text-orange-400 mx-2 ">₹{item.price}</del>
                  </td>
                  
                 

                  <td className="p-4 text-orange-500 font-medium">
                    {item.discount}%
                  </td>

                  <td className="p-4 text-yellow-500">
                    {"★".repeat(4)}
                    {"☆".repeat(5 - 4)}
                  </td>

                  <td className="p-4 text-center space-x-2">
                     {/* <button onClick={()=>setProducts(item)}
                     className="px-3 py-1 text-sm bg-[#e7f1ff] text-[#0d3b66] rounded-md hover:bg-[#d0e7ff] transition">
                    <EyeFilled />
                    </button> */}
                    <button
  onClick={() => router.push(`/admin/productDetails/${item._id}`)}
  className="px-3 py-1 text-sm bg-[#e7f1ff] text-[#0d3b66] rounded-md"
>
  <EyeFilled />
</button>

                    <button 
                    onClick={() => handleEdit(item)} 
                    className="px-3 py-1 text-sm bg-[#e7f1ff] text-[#0d3b66] rounded-md hover:bg-[#d0e7ff] transition">
                      <EditOutlined />
                    </button>

                    <button className="px-3 py-1 text-sm bg-[#ffe8d6] text-[#ff4d00] rounded-md hover:bg-[#ffd5bd] transition">
                     <Popconfirm
  title="Are you sure to delete this order?"
  // onConfirm={() => handleDelete(item.orderId)}
  okText="Yes"
  cancelText="No"
>
  <DeleteOutlined
    className="text-red-500 hover:text-red-700 cursor-pointer text-lg"
    onClick={()=>handleDelete(item._id)}
  />
</Popconfirm>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className='flex justify-end mt-3'> 
         
 <Pagination 
 align="end" 
 defaultCurrent={1} 
 total={data?.total}
 onChange={onPaginate}
 
 />
        </div>
      </section>

      {showModal && (
        <AddProduct
          showModal={showModal}
          setShowModal={setShowModal}
          handleAddProduct={handleAddProduct}
        />
      )}
    </div>
    </>
  )
}

export default Products