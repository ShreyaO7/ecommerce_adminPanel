import * as nodemailer from 'nodemailer';


const transporter = nodemailer.createTransport({
  host: "smtp.ethereal.email",
  port: 587,
  secure: false, // 587 ke liye false, 465 ke liye true
  auth: {
   user: process.env.EMAIL_USER, 
    pass: process.env.EMAIL_PASS,
  },
});

export const sendOtpEmail = async (email: string, otp: string, purpose: string) => {
  try {
    const info = await transporter.sendMail({
      from: '"OTP Service" <service@yourdomain.com>', 
      to: email, // Pehle yahan static email tha, ab dynamic hai
      subject: `Verification Code for ${purpose}`, // Purpose ka use subject mein
      text: `Your OTP is ${otp}. It will expire in 5 minutes.`,
      html: `
        <div style="font-family: sans-serif; border: 1px solid #eee; padding: 20px; border-radius: 10px;">
          <h2 style="color: #4F46E5;">Email Verification</h2>
          <p>You are trying to <strong>${purpose}</strong>.</p>
          <p>Your OTP code is:</p>
          <h1 style="background: #f4f4f4; padding: 10px; display: inline-block; letter-spacing: 5px;">${otp}</h1>
          <p style="color: gray; font-size: 12px;">This code expires in 5 minutes.</p>
        </div>
      `,
    });

    console.log("Message sent: %s", info.messageId);
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error("Error sending email:", error);
    return { success: false, error };
  }
};