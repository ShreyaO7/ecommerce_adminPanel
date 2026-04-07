import connectDB from "@/app/lib/db";
import servercatchError from "@/app/lib/server-catch-error";
import ProductModel from "@/app/models/products.model";

import { NextRequest, NextResponse as res } from "next/server";
export const GET = async (
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) => {  
  try {
  const { id } = await context.params;
    await connectDB();
    const product = await ProductModel.findById(id);

    if (!product) {
      return res.json(
        { message: "Product not found" },
        { status: 404 }
      );
    }

    return res.json(product);
  } catch (error) {
    return servercatchError(error);
  }
};
export const PUT = async (req: NextRequest,  context: { params: Promise<{ id: string }> }) => {
  try {
 
    await connectDB();

     const { id } = await context.params;
     console.log(id);
    const body = await req.json();

 const product = await ProductModel.findByIdAndUpdate(
  id,
  body,
  { new: true }
);

    if (!product) {
      return res.json({ message: "Product not found with this id" }, { status: 404 });
    }

    return res.json({
      success: true,
      message: "Product updated successfully",
      product
    });

  } catch (error) {
    return servercatchError(error);
  }
};

export const DELETE = async (req: NextRequest, context: { params: Promise<{ id: string }> }) => {
  try {
    await connectDB();
     const { id } = await context.params;
     console.log(id);

 const product = await ProductModel.findByIdAndDelete(id);

    if (!product) {
      return res.json({ message: "Product not found with this id" }, { status: 404 });
    }

    return res.json({
      success: true,
      message: "Product Deleted successfully",
      
    });

  } catch (error) {
    return servercatchError(error);
  }
};