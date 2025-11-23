import { useState } from "react";
import axios from "axios";

function App() {
  const [form, setForm] = useState({ name: "", description: "", phone: "" });
  const [otp, setOtp] = useState("");
  const [showOtpPopup, setShowOtpPopup] = useState(false);

  const sendOtp = async () => {
    try {
      await axios.post("http://localhost:5000/send-otp", form);
      setShowOtpPopup(true); // SHOW POPUP
    } catch (err) {
      alert("Error sending OTP");
    }
  };

  const verifyOtp = async () => {
    try {
      const res = await axios.post("http://localhost:5000/verify-otp", {
        name: form.name,
        description: form.description,
        phone: form.phone,
        otp,
      });

      alert(res.data.message);
      setShowOtpPopup(false); // CLOSE POPUP
    } catch (err) {
      alert("Invalid OTP");
    }
  };

  return (
    <div style={{ padding: 40 }}>
      <h2>Enter Details</h2>

      <input
        placeholder="Name"
        onChange={(e) => setForm({ ...form, name: e.target.value })}
      />
      <br />
      <br />

      <input
        placeholder="Description"
        onChange={(e) => setForm({ ...form, description: e.target.value })}
      />
      <br />
      <br />

      <input
        placeholder="Phone (e.g. +923001234567)"
        onChange={(e) => setForm({ ...form, phone: e.target.value })}
      />
      <br />
      <br />

      <button onClick={sendOtp}>Send OTP</button>

      {/* ---------------- POPUP MODAL ---------------- */}
      {showOtpPopup && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: "rgba(0,0,0,0.5)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              background: "white",
              padding: 30,
              borderRadius: 10,
              width: 300,
              textAlign: "center",
            }}
          >
            <h3>Enter OTP</h3>

            <input
              style={{ padding: 10, width: "100%" }}
              placeholder="Type your OTP"
              onChange={(e) => setOtp(e.target.value)}
            />
            <br />
            <br />

            <button onClick={verifyOtp}>Verify OTP</button>
            <br />
            <br />

            <button onClick={() => setShowOtpPopup(false)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
