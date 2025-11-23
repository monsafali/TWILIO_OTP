// models/Otp.js
import mongoose from "mongoose";

const otpSchema = new mongoose.Schema({
  phone: String,
  otp: String,
  createdAt: {
    type: Date,
    default: Date.now,
    expires: 300, // OTP expires in 5 minutes
  },
});

export default mongoose.model("Otp", otpSchema);
