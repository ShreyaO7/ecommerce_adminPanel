import connectDB from "@/app/lib/db";
import servercatchError from "@/app/lib/server-catch-error";
import UserModel from "@/app/models/user.model";
import OtpModel from "@/app/models/otp.model";
import { NextRequest, NextResponse as res } from "next/server";


export async function POST(req: NextRequest) {
  try {
    await connectDB();

    const body = await req.json();
    const { email, otp } = body;

    // 1. Find OTP record
    const record = await OtpModel.findOne({ email: email.trim()});

    if (!record) {
      return res.json({ message: "OTP not found" }, { status: 400 });
    }

    // 2. Check expiry
    if (record.expiresAt < new Date()) {
      return res.json({ message: "OTP expired" }, { status: 400 });
    }

    // 3. Match OTP
    if (record.otp !== otp) {
      return res.json({ message: "Invalid OTP" }, { status: 400 });
    }

    record.isVerify = true;
    await record.save();
   
    // 4. Create user
    const newUser = await UserModel.create({
      name: record.name,
      email: record.email,
      mobileNo: record.mobileNo,
      password: record.password, 
     
    });

    // 5. Delete OTP record
    // await OtpModel.deleteOne({ email }); yha ab maunally delete krne ki need ni h 

    return res.json(
      { message: "Account created successfully", user: newUser },
      { status: 201 }
    );

  } catch (error) {
    return servercatchError(error);
  }
}