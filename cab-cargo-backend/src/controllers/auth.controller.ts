import { Request, Response } from "express";
import jwt from "jsonwebtoken";
import User from "../models/User";

// In-memory OTP store: phone -> otp
const otpStore: Record<string, string> = {};

export const sendOtp = async (req: Request, res: Response) => {
  const { phone } = req.body;
  if (!phone) return res.status(400).json({ message: "Phone number required" });

  // Generate random 6-digit OTP
  const otp = Math.floor(100000 + Math.random() * 900000).toString();

  // Store OTP (in production, use a proper service like Twilio)
  otpStore[phone] = otp;

  // TODO: Send OTP via SMS service
  console.log(`OTP for ${phone}: ${otp}`);

  res.json({ message: "OTP sent successfully" });
};

export const verifyOtp = async (req: Request, res: Response) => {
  const { phone, otp } = req.body;
  if (!phone || !otp) return res.status(400).json({ message: "Phone and OTP required" });

  const storedOtp = otpStore[phone];

  // 👇 MOVE LOG HERE
  console.log("Stored OTP:", storedOtp, "Received OTP:", otp);

  if (!storedOtp || storedOtp !== otp) {
    return res.status(400).json({ message: "Invalid OTP" });
  }

  // OTP valid → create or find user
  let user = await User.findOne({ phone });
  if (!user) {
    user = await User.create({ phone, role: "customer" });
  }

  // Clear OTP
  delete otpStore[phone];

  const token = jwt.sign(
    { userId: user._id, role: user.role },
    process.env.JWT_SECRET as string,
    { expiresIn: "7d" }
  );

  res.json({
    message: "Login successful",
    token,
    user: { id: user._id, phone: user.phone, role: user.role },
  });
};