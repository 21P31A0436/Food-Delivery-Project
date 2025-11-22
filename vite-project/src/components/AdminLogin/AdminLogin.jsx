import React, { useState } from "react";
import "./AdminLogin.css";
import { toast } from "react-toastify";

const AdminLogin = ({ setShowAdminLogin }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:5000/api/user/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!data.success) {
        toast.error(data.message);
        return;
      }

      if (data.role !== "admin") {
        toast.error("Access denied. Not an admin user.");
        return;
      }

      // Save admin token
      localStorage.setItem("adminToken", data.token);

      toast.success("Admin login successful!");

      // Redirect to admin portal
      window.location.href = "http://localhost:5174/admin";

    } catch (err) {
      toast.error("Server error");
      console.log(err);
    }
  };

  

  return (
    <div className="admin-login-overlay">
      <div className="admin-login-box">
        <h2>Admin Login</h2>
        <form onSubmit={handleLogin}>
          <input
            type="email"
            placeholder="Admin Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Admin Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <div className="btns">
            <button type="submit" className="login-btn">Login</button>
            <button type="button" className="cancel-btn" onClick={() => setShowAdminLogin(false)}>Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AdminLogin;
