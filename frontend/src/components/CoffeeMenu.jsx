import React from "react";
import CoffeeImg from "../assets/COFFEE.png";

const CoffeeMenu = () => {
  return (
    <div className="coffees-container">
      <div className="coffee-image-wrapper">
        <img src={CoffeeImg} alt="Coffee Section" width="320" height="400" />
      </div>
      <div className="coffee-content">
        <div className="coffee-content-inner">
          <h1>COFFEE</h1>
          <div className="coffee-menu-item">
            <span>Food Name Here ............$00.00</span>
            <p>This is Photoshop's version of Lorem Ipsum.</p>
          </div>
          <div className="coffee-menu-item">
            <span>Food Name Here ............$00.00</span>
            <p>This is Photoshop's version of Lorem Ipsum.</p>
          </div>
          <div className="coffee-menu-item">
            <span>Food Name Here ............$00.00</span>
            <p>This is Photoshop's version of Lorem Ipsum.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CoffeeMenu;
