import React from "react";
import "../styles/COFFEE.css";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Promotions from "../components/Promotions";
import PremiumSection from "../components/PremiumSection";
import MatchaLatte from "../components/MatchaLatte";
import SweetMoments from "../components/SweetMoments";
import WeekendDiscount from "../components/WeekendDiscount";
import CoffeeMenu from "../components/CoffeeMenu";
import SpecialCoffee from "../components/SpecialCoffee";

const Coffee = () => {
  return (
    <div className="Coffee-container">
      <Navbar />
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
