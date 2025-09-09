// import React, { useState } from "react";
// import { useNavigate, Link } from "react-router-dom";
// import { signUpUser } from "../services/api"; // ✅ Import API

// function SignUpPage() {
//   const [userName, setUserName] = useState("");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [error, setError] = useState("");
//   const navigate = useNavigate();

//   const handleSignUp = async (e) => {
//     e.preventDefault();
//     try {
//       await signUpUser(userName, email, password);
//       alert("Sign up successful! Please login.");
//       navigate("/login");
//     } catch (err) {
//       setError("Sign up failed. Try again.");
//     }
//   };

//   return (
//     <div className="signup-container">
//       <h2>Sign Up</h2>
//       <form onSubmit={handleSignUp}>
//         <input
//           type="text"
//           placeholder="Enter Username"
//           value={userName}
//           onChange={(e) => setUserName(e.target.value)}
//           required
//         />
//         <input
//           type="email"
//           placeholder="Enter Email"
//           value={email}
//           onChange={(e) => setEmail(e.target.value)}
//           required
//         />
//         <input
//           type="password"
//           placeholder="Enter Password"
//           value={password}
//           onChange={(e) => setPassword(e.target.value)}
//           required
//         />
//         <button type="submit">Sign Up</button>
//         {error && <p style={{ color: "red" }}>{error}</p>}
//       </form>
//       <p>
//         Already have an account? <Link to="/login">Login here</Link>
//       </p>
//     </div>
//   );
// }

// export default SignUpPage;


import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { signUpUser } from "../services/api";
import "../styles/AuthPage.css";
import Footer from "./Footer";
import Header from "./Header";
import { toast } from "react-toastify";

function SignUpPage() {
  const [userName, setUserName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
   const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSignUp = async (e) => {
    e.preventDefault();
    try {
      await signUpUser(userName, email, password);
      toast.success("Sign up successful! Please login.");
      navigate("/login");
    } catch (err) {
      toast.error("Sign up failed. Try again.");
    }
  };

  return (
    <div className="page-container">
      <Header />
    <div className="auth-page">
      <div className="auth-container">
        <h2 className="auth-title">Create an Account 🚀</h2>
        <p className="auth-subtitle">Join BlogNest today and start sharing!</p>

        <form onSubmit={handleSignUp} className="auth-form">
          <input
            type="text"
            placeholder="Enter Username"
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
            required
          />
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

          <button type="submit" className="auth-btn">Sign Up</button>
          {error && <p className="error">{error}</p>}
        </form>

        <p className="auth-text">
          Already have an account? <Link to="/login">Login here</Link>
        </p>
      </div>
    </div>
    <Footer />
    </div>
  );
}

export default SignUpPage;
