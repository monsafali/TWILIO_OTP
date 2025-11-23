// server.js
import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import twilio from "twilio";
import User from "./models/User.js";
import Otp from "./models/Otp.js";

dotenv.config();

const app = express();
app.use(express.json());
app.use(cors());

// Twilio Client
const client = twilio(process.env.TWILIO_SID, process.env.TWILIO_TOKEN);

// Connect DB
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

// ➤ SEND OTP
app.post("/send-otp", async (req, res) => {
  const { name, description, phone } = req.body;

  const otp = Math.floor(100000 + Math.random() * 900000).toString();

  try {
    await client.messages.create({
      body: `Your OTP is ${otp}`,
      from: process.env.TWILIO_NUMBER,
      to: phone,
    });

    // Save only OTP, not user
    await Otp.findOneAndUpdate({ phone }, { otp }, { upsert: true, new: true });

    res.json({ success: true, message: "OTP sent successfully" });
  } catch (err) {
    console.log(err);
    res.status(500).json({ success: false, message: "Failed to send OTP" });
  }
});

// ➤ VERIFY OTP
app.post("/verify-otp", async (req, res) => {
  const { name, description, phone, otp } = req.body;

  const record = await Otp.findOne({ phone });

  if (!record) {
    return res.status(400).json({ success: false, message: "OTP expired" });
  }

  if (record.otp !== otp) {
    return res.status(400).json({ success: false, message: "Invalid OTP" });
  }

  // OTP matched → Now create user
  const user = new User({
    name,
    description,
    phone,
    isOtpVerified: true,
  });

  await user.save();

  // Delete OTP
  await Otp.deleteOne({ phone });

  res.json({ success: true, message: "OTP verified and user saved!" });
});


app.listen(process.env.PORT, () => {
  console.log(`Server running on ${process.env.PORT}`);
});
