import React from "react";
import SpecialCoffee from "../assets/Special Coffee.png";
import Logo from "../assets/Logo.png";

const SpecialCoffeeSection = () => {
  return (
    <div className="coffee-coffee-container">
      <div className="menu-text">
        <div className="main">
          <h2>SPECIAL COFFEE</h2>
          <div className="item">
            <span className="descriptions">Food Name Here .............$00.00</span><br />
            <p>this is Photoshop's version of Lorem Ipsum</p>
          </div>
          <div className="item">
            <span className="descriptions">Food Name Here ..............$00.00</span><br />
            <p>this is Photoshop's version of Lorem Ipsum</p>
          </div>
          <div className="item">
            <span className="descriptions">Food Name Here ..............$00.00</span><br />
            <p>this is Photoshop's version of Lorem Ipsum</p>
          </div>
        </div>
      </div>

      <div className="menu-image">
        <img src={SpecialCoffee} alt="Special Coffee" />
      </div>

      <div className="logo">
        <img src={Logo} alt="Logo Icon" />
      </div>
    </div>
  );
};

export default SpecialCoffeeSection;
