// models/User.js
import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: String,
  description: String,
  phone: String,
  otp: String,
  isOtpVerified: {
    type: Boolean,
    default: false,
  },
});

// PRE SAVE → Do not allow save if OTP is not verified
userSchema.pre("save", function (next) {
  if (!this.isOtpVerified) {
    return next(new Error("OTP not verified"));
  }
  next();
});

export default mongoose.model("User", userSchema);
