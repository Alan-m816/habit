import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./authstyle.css"

const ResetPassword = () => {
  const [form, setForm] = useState({ email: "", otp: "", newPassword: "" });
  const navigate = useNavigate();

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/auth/reset-password", form);
      alert(res.data.msg);
      navigate("/login");
    } catch (err) {
      alert(err.response?.data?.msg || "Error occurred");
    }
  };

  return (
    <div className="form-container">
      <form className="form-card" onSubmit={handleSubmit}>
        <h2 className="form-title">Reset Password</h2>
        <input
          className="form-input"
          name="email"
          placeholder="Email"
          onChange={handleChange}
          required
        />
        <input
          className="form-input"
          name="otp"
          placeholder="OTP"
          onChange={handleChange}
          required
        />
        <input
          className="form-input"
          name="newPassword"
          type="password"
          placeholder="New Password"
          onChange={handleChange}
          required
        />
        <button className="form-button" type="submit">Reset Password</button>
      </form>
    </div>
  );
};

export default ResetPassword;
