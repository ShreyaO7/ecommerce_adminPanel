import connectDB from "@/app/lib/db";
import servercatchError from "@/app/lib/server-catch-error";
import UserModel from "@/app/models/user.model";
import OtpModel from "@/app/models/otp.model"; // create this
import bcrypt from "bcryptjs";
import { NextRequest, NextResponse as res } from "next/server";
import { sendOtpEmail } from "@/app/lib/OtpNodemailer";

export async function POST(req: NextRequest) {
  try {
    await connectDB();

    const body = await req.json();
    const { name, email, mobileNo, password, purpose } = body;


    // 1. Check user exists
    const user = await UserModel.findOne({ email}); 
    if (user) {
      return res.json({ message: "User already exist" }, { status: 400 });
    }

    // 2. Generate OTP
const otp = Math.floor(1000 + Math.random() * 9000).toString();

  

    // 3 Save OTP + user data temporarily
    await OtpModel.findOneAndUpdate(
      { email },
      {
        name,
        email,
        mobileNo,
        password,
        otp,
        isVerify: false,
       expiresAt: new Date(Date.now() + 5 * 60 * 1000) 
      },
      { upsert: true, new: true }
    );

    // 4. Send Real Email via Nodemailer
    const emailResponse = await sendOtpEmail(email, otp, "Registration");

    if (!emailResponse.success) {
        // Agar email nahi gaya toh error return kar do
        return res.json({ message: "Failed to send OTP email" }, { status: 500 });
    }

    

    // 5. Send OTP (for now console)
    console.log("OTP:", otp);

    return res.json(
      { 
         message: "OTP sent successfully to your email", 
          otp
         },
      { status: 200 }
    );

  } catch (error) {
    return servercatchError(error);
  }
}