import React, { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../styles/COFFEE.css";

import Logo from "../assets/Logo.png";
import Instagram from "../assets/Instagram.png";
import Facebook from "../assets/Facebook.png";
import Twitter from "../assets/Twitter.png";
import WhatsApp from "../assets/WhatsApp.png";

import Hero from "../components/Hero";
import Promotions from "../components/Promotions";
import PremiumSection from "../components/PremiumSection";
import MatchaLatte from "../components/MatchaLatte";
import SweetMoments from "../components/SweetMoments";
import WeekendDiscount from "../components/WeekendDiscount";
import CoffeeMenu from "../components/CoffeeMenu";
import SpecialCoffee from "../components/SpecialCoffee";

const Coffee = () => {
  const navigate = useNavigate();

  // ✅ Logout function
  const handleLogout = () => {
    localStorage.removeItem("authToken"); // remove token
    navigate("/"); // go home
  };

  return (
    <div className="Coffee-container">

      {/* ✅ Navbar inside this file */}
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

        {/* Social + Logout */}
        <div className="Coffee-right-section">

          <div className="Coffee-social-icons">
            <img src={Instagram} alt="Instagram" />
            <img src={Facebook} alt="Facebook" />
            <img src={Twitter} alt="Twitter" />
            <img src={WhatsApp} alt="WhatsApp" />
          </div>

          {/* ✅ Logout Button */}
          <button className="Coffee-logout-btn" onClick={handleLogout}>
            Logout
          </button>

        </div>
      </nav>
      {/* ✅ Navbar ends */}

      {/* Page Components */}
      <Hero />
      <Promotions />
      <PremiumSection />
      <MatchaLatte />
      <SweetMoments />
      <WeekendDiscount />
      <CoffeeMenu />
      <SpecialCoffee />
    </div>
  );
};

export default Coffee;
