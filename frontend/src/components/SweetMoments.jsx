import React from "react";
import SweetMemories from "../assets/Sweet-memories.png";

const SweetMoments = () => {
  return (
    <div className="Sweet-Momoments-main-container">
      <div className="Sweet-Momoments-left-container">
        <img src={SweetMemories} alt="Sweet Memories" />
      </div>
      <div className="Sweet-Momoments-right-container">
        <div className="Sweet-Momoments-detail">
          <h1>
            Sweet<br /><span>Moments</span>
          </h1>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit,<br />
            sed do eiusmod tempor incididunt ut labore et dolore <br />
            magna aliqua. Ut sem viverra aliquet eget sit amet tellus.
          </p>
        </div>
      </div>
    </div>
  );
};

export default SweetMoments;
