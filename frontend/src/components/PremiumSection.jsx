import React from "react";
import PremiumCoffee from "../assets/Premium-Coffee.png";

const PremiumSection = () => {
  return (
    <div className="premium-container">
      <div className="premium_top_content">
        <div className="premium_top_left_content">
          <h2>LOREM IPSUM 1</h2>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt.</p>
        </div>
        <div className="premium_top_center_content">
          <h2>LOREM 2</h2>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt.</p>
        </div>
        <div className="premium_top_right_content">
          <h2>LOREM 3</h2>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt.</p>
        </div>
      </div>

      <div className="premium-coffee-section">
        <div className="premium-coffee-text">
          <h1>
            PREMIUM<br /><span>COFFEE</span>
          </h1>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit,<br />
            sed do eiusmod tempor incididunt ut labore et dolore <br />
            magna aliqua. Ut sem viverra aliquet eget sit amet tellus.
          </p>
        </div>
        <img src={PremiumCoffee} alt="Premium coffee" className="premium-coffee-image" />
      </div>
    </div>
  );
};

export default PremiumSection;
