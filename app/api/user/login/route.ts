

import mongoose from "mongoose";
import connectDB from "@/app/lib/db";
import servercatchError from "@/app/lib/server-catch-error";    
import UserModel from "@/app/models/user.model";
import { NextRequest, NextResponse as res } from "next/server";
import bcrypt from "bcryptjs";

export const POST = async (req: NextRequest) => {
  try {
    await connectDB();

    const { email, password } = await req.json();

    const user = await UserModel.findOne({ email });

    if (!user) {
      return res.json({ message: "User not found" }, { status: 404 });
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