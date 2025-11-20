import React from "react";
import "../styles/Signup.css";
import { FaUser, FaEnvelope, FaLock, FaGoogle } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const Signup = () => {
  const navigate = useNavigate();

  const handleSignup = async (e) => {
    e.preventDefault();
    const fullname = e.target.fullname.value;
    const email = e.target.email.value;
    const mobile = e.target.mobile.value;
    const password = e.target.password.value;

    const res = await fetch("http://localhost:3003/api/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ fullname, email, mobile, password }),
    });

    const data = await res.json();
    alert(data.message);

    if (res.ok) navigate("/login");
  };

  return (
    <div className="background-container">
      <div className="login-container">
        <div className="login-panel image-panel">
          <div className="overlay-text">
            <h2>Experience the perfect blend.</h2>
          </div>
        </div>

        <div className="login-panel form-panel">
          <div className="form-tabs">
            <a href="#" className="tab-link active" data-tab="signup">
              SIGN UP
            </a>
          </div>

          <div id="signup">
            <h3>Create Account</h3>
            <form onSubmit={handleSignup}>
              <div className="input-group">
                <input type="text" placeholder="Full Name" name="fullname" required />
                <FaUser />
              </div>

              <div className="input-group">
                <input type="email" placeholder="Email Address" name="email" required />
                <FaEnvelope />
              </div>

              <div className="input-group">
                <input type="text" placeholder="Phone Number" name="mobile" required />
                <FaLock />
              </div>

              <div className="input-group">
                <input type="password" placeholder="Password" name="password" required />
                <FaLock />
              </div>

              <button type="submit" className="login-btn">
                Sign Up
              </button>

              <div className="remember" style={{ textAlign: "center", marginTop: "15px" }}>
                Already have an account?{" "}
                <a href="/login" style={{ color: "#d68c45", textDecoration: "none" }}>
                  Login
                </a>
              </div>

              <div className="divider">
                <span>— or —</span>
              </div>

              <div className="social-login">
                <button className="social-btn google">
                  <FaGoogle /> Sign Up with Google
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;
