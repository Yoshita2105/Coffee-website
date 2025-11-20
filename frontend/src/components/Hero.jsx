import React from "react";
import CoffeeFestival from "../assets/Coffee-Festival.png";
import Slide from "../assets/Slide.png";

const Hero = () => {
  return (
    <>
      <div className="Coffee-hero">
        <img src={CoffeeFestival} alt="Coffee Festival" className="coffee-image" />
        <div className="Coffee-hero1">
          <h1 className="title">COFFEE</h1>
          <span>FESTIVAL</span>
          <p className="description">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do<br />
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut 
            sem viverra aliquet eget sit amet tellus.
          </p>
        </div>
      </div>

      <div className="Coffee-hero2">
        <img src={Slide} alt="coffee slide" />
      </div>
    </>
  );
};

export default Hero;
