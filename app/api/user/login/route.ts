


import connectDB from "@/app/lib/db";
import servercatchError from "@/app/lib/server-catch-error";    
import UserModel from "@/app/models/user.model";
import { NextRequest, NextResponse as res } from "next/server";
import bcrypt from "bcryptjs";

export const POST = async (req: NextRequest) => {
  try {
    await connectDB();
    const body= await req.json();
const email= body.email;
const password=body.password;
const provider=body.provider;
    

    const user = await UserModel.findOne({ email });
    const payload ={
      id:user._id,
      email:user.email,
      name:user.name,
      gender:"female",
    }

    if (!user) {
      return res.json({ message: "User not found" }, { status: 404 });
    }

    if(provider==="google"){
      return res.json(payload);
    }
    const isLogin = await bcrypt.compare(password, user.password);

    if (!isLogin) {
      return res.json({ message: "Invalid credentials" }, { status: 401 });
    }


    return res.json(
      { message: "User logged in successfully" },
      { status: 200 }
    );
  } catch (err) {
    return servercatchError(err);
  }
};