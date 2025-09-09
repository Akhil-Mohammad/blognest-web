import React from "react";
import { useNavigate } from "react-router-dom";
import { logoutUser } from "../services/api";
import "../styles/LandingPage.css";
import Profile from "./Profile";
import { toast } from "react-toastify";

function Header() {
  const navigate = useNavigate();
  const accessToken = localStorage.getItem("accessToken");
  const refreshToken = localStorage.getItem("refreshToken");

  const handleLogout = async () => {
    try {
      if (!refreshToken) {
        localStorage.clear();
        toast.info("Logged out  successfully");
        navigate("/");
        return;
      }

      // Call API to logout
      await logoutUser(refreshToken);

      // Clear local storage after logout
      localStorage.removeItem("accessToken");
      localStorage.removeItem("refreshToken");
      localStorage.removeItem("user");

      navigate("/");
    } catch (error) {
      console.error("Logout failed:", error);
      alert("Failed to logout. Please try again.");
    }
  };

  const handleWriteClick = () => {
    if (!accessToken) {
      toast.error("Please login to write a blog!");
      navigate("/login");
    } else {
      navigate("/blog");
    }
  };

  return (
    <header className="landing-header">
      <div className="logo" onClick={() => navigate("/")}>BlogNest</div>

      <div className="nav-buttons">
        <button className="action-button" onClick={handleWriteClick}>
          Write
        </button>

        

        {accessToken ? (
          <>
           
          <button className="action-button logout" onClick={handleLogout}>
            Logout
          </button>
          <Profile />
          </>
        ) : (
          <button className="action-button" onClick={() => navigate("/login")}>
            Login
          </button>

         
        )}
      </div>
    </header>
  );
}

export default Header;
