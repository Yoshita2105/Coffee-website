import React from "react";
import WeekendDiscount from "../assets/weekend discount.png";

const WeekendDiscountSection = () => {
  return (
    <div className="Weekend-Discount-main-container">
      <div className="Weekend-Discount-Left-container">
        <div className="Weekend-Discount-detail">
          <h1>
            WEEKEND<br />DISCOUNT
          </h1>
          <p>
            Or eu in elit. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos.
            Mauris in erat justo. Nullam ac urna eu felis dapibus condimentum sit amet a augue. Sed non neque elit. Sed
            ut imperdiet nisi. Proin condimentum fermentum nunc. Etiam pharetra, erat sed fermentum.
          </p>
        </div>
      </div>
      <div className="Weekend-Discount-right-container">
        <img src={WeekendDiscount} alt="Weekend Discount" />
      </div>
    </div>
  );
};

export default WeekendDiscountSection;
