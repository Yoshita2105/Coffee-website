import React from "react";
import "../styles/Login.css";
import { FaEnvelope, FaLock, FaGoogle, FaFacebookF } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;

    const res = await fetch("http://localhost:3003/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json();
    alert(data.message);

    if (res.ok) {
      navigate("/homemain"); 
    }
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
            <a href="#" className="tab-link active" data-tab="login">
              LOG IN
            </a>
          </div>

          <div className="form-content active" id="login">
            <h3>Welcome Back!</h3>
            <form onSubmit={handleLogin}>
              <div className="input-group">
                <input type="email" placeholder="Email Address" name="email" required />
                <FaEnvelope />
              </div>

              <div className="input-group">
                <input type="password" placeholder="Password" name="password" required />
                <FaLock />
              </div>

              <button type="submit" className="login-btn">
                Log In
              </button>

              <div className="remember" style={{ textAlign: "center", marginTop: "15px" }}>
                Don't have an account?{" "}
                <a href="/signup" style={{ color: "#d68c45", textDecoration: "none" }}>
                  Sign Up
                </a>
              </div>

              <div className="divider">
                <span>— or —</span>
              </div>

              <div className="social-login">
                <button className="social-btn google">
                  <FaGoogle /> Continue with Google
                </button>
                <button className="social-btn facebook">
                  <FaFacebookF /> Continue with Facebook
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
