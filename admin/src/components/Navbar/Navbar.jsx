import React from 'react';
import { assets } from '../../assets/assets';
import './Navbar.css';

const Navbar = () => {

  const logout = () => {
    localStorage.removeItem("admin");
    window.location.href = "http://localhost:5173/user"; 
  };

  return (
    <div className="navbar">

      {/* LEFT: Tomato Logo */}
      <img src={assets.logo} className="logo" alt="Tomato Logo" />

      {/* CENTER: Admin Panel text */}
      <nav className="admin-navbar">
        <h2>Admin Panel</h2>
      </nav>

      {/* RIGHT: Logout + Profile */}
      <div className="nav-right">
        <button onClick={logout} className="logout-btn">Logout</button>
        <img className="profile" src={assets.profile_image} alt="Admin" />
      </div>

    </div>
  );
};

export default Navbar;
