import React from "react";
import CapuccinoDay from "../assets/Capuccino Day.png";
import DessertsDay from "../assets/Desserts Day.png";
import IceCoffee from "../assets/Ice coffee.png";

const Promotions = () => {
  return (
    <div className="promotion-container">
      <div className="promotion-heading">
        <h1>Promotions</h1>
      </div>
      <div className="promotion-section">
        <div className="promotion-rectangle"></div>
        <div className="promotion-images">
          <div className="promotion-image"><img src={CapuccinoDay} alt="Promotion 1" /></div>
          <div className="image"><img src={DessertsDay} alt="Promotion 2" /></div>
          <div className="image"><img src={IceCoffee} alt="Promotion 3" /></div>
        </div>
      </div>
    </div>
  );
};

export default Promotions;
