import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./authstyle.css"

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async e => {
    e.preventDefault();
    try {
        const res = await api.post("/auth/forgot-password", { email });
        alert(res.data.msg);
        navigate("/reset-password"); 
    } catch (err) {
      alert(err.response?.data?.msg || "Error occurred");
    }
  };

  return (
    <div className="form-container">
      <form className="form-card" onSubmit={handleSubmit}>
        <h2 className="form-title">Forgot Password</h2>
        <input
          className="form-input"
          type="email"
          placeholder="Email"
          onChange={e => setEmail(e.target.value)}
          required
        />
        <button className="form-button" type="submit">Send OTP</button>
      </form>
    </div>
  );
};

export default ForgotPassword;
