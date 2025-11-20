import React from "react";
import { Link } from "react-router-dom";
import "../styles/COFFEE.css";

import Logo from "../assets/Logo.png";
import Instagram from "../assets/Instagram.png";
import Facebook from "../assets/Facebook.png";
import Twitter from "../assets/Twitter.png";
import WhatsApp from "../assets/WhatsApp.png";

const Navbar = () => {
  return (
    <nav className="Coffee-navbar">
      
      {/* Logo */}
      <div className="Coffee-logo">
        <Link to="/">
          <img src={Logo} alt="coffee logo" />
        </Link>
      </div>

      {/* Navigation Links */}
      <ul className="Coffee-nav-links">
        <li><Link to="/">HOME</Link></li>
        <li><Link to="/menu">MENU</Link></li>
        <li><Link to="/contact">CONTACT</Link></li>
        <li><Link to="/review">REVIEW</Link></li>
        <li><Link to="/about">ABOUT</Link></li>
      </ul>

      {/* Social + Buttons */}
      <div className="Coffee-right-section">
        <div className="Coffee-social-icons">
          <img src={Instagram} alt="Instagram" />
          <img src={Facebook} alt="Facebook" />
          <img src={Twitter} alt="Twitter" />
          <img src={WhatsApp} alt="WhatsApp" />
        </div>

        {/* Auth Buttons */}
        <div className="Coffee-auth-buttons">
          <Link to="/login" className="Coffee-login-btn">Login</Link>
          <Link to="/signup" className="Coffee-signup-btn">Signup</Link>
        </div>
      </div>

    </nav>
  );
};

export default Navbar;
