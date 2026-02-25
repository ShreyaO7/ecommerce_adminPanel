import mongoose from "mongoose";
import connectDB from "@/app/lib/db";
import UserModel from "@/app/models/user.model";
import { NextRequest,NextResponse as res } from "next/server";
import servercatchError from "@/app/lib/server-catch-error";
export const POST = async (req: NextRequest) => {
    try {
           await connectDB();
          console.log(process.env.MONGODB_URL);
        const body =await req.json()
        await UserModel.create(body)
      
        return res.json({message:"User created successfully"},{status:200});
    } catch (err) {
        return servercatchError(err);  
    }
}