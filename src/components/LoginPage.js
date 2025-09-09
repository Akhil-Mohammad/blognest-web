import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { loginUser } from "../services/api";
import "../styles/AuthPage.css"; // ✅ Use the same CSS for both pages
import Header from "./Header";
import Footer from "./Footer";
import { toast } from "react-toastify";

function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
   const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await loginUser(email, password);
      localStorage.setItem("user", JSON.stringify(response.data));
      localStorage.setItem("accessToken", response.data.accessToken);
    localStorage.setItem("refreshToken", response.data.refreshToken);
      navigate("/");
      toast.success("Login successful!");
    } catch (err) {
      toast.error("Invalid email or password!");
    }
  };

  return (
    
     <div className="page-container">
      <Header />

    <div className="auth-page">
    
    
      <div className="auth-container">
    
        <h2 className="auth-title">Welcome Back 👋</h2>
        <p className="auth-subtitle">Login to continue to BlogNest</p>

        <form onSubmit={handleLogin} className="auth-form">
          <input
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
           <div className="password-container">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <span
              className="eye-icon"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? "🙈" : "👁️"}
            </span>
          </div>

          <button type="submit" className="auth-btn">Login</button>
          {error && <p className="error">{error}</p>}
        </form>

        <p className="auth-text">
          New user? <Link to="/signup">Sign up here</Link>
        </p>
      </div> 
    </div>

    <Footer />
    </div>
  );
}

export default LoginPage;
