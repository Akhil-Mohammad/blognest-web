import React, { useState, useEffect } from "react";
import { getUserById } from "../services/api";
import "../styles/Profile.css";

const Profile = () => {
  const [open, setOpen] = useState(false);
  const [user, setUser] = useState(null);

  // Get user data from localStorage
  const userData = JSON.parse(localStorage.getItem("user"));
  const userId = userData?.id || 253;

  // Fetch user data immediately after login
  const fetchUser = async () => {
    try {
      const response = await getUserById(userId);
      setUser(response.data);
    } catch (error) {
      console.error("Error fetching user profile:", error);
    }
  };

  // ✅ Fetch user data on mount
  useEffect(() => {
    if (userId) {
      fetchUser();
    }
  }, [userId]);

  // Get first letter of username
  const getInitial = (name) => {
    return name ? name.charAt(0).toUpperCase() : "?";
  };

  return (
    <div className="profile-container">
      {/* Profile Avatar */}
      <div className="profile-avatar" onClick={() => setOpen(!open)}>
        {user ? getInitial(user.userName) : "?"}
      </div>

      {/* Profile Dropdown */}
      {open && user && (
        <div className="profile-dropdown">
          <div className="profile-header">
            <div className="profile-avatar-large">
              {getInitial(user.userName)}
            </div>
            <p className="profile-username">{user.userName}</p>
            <p className="profile-email">{user.userName}</p>
          </div>

          <div className="profile-divider"></div>
          <div className="profile-details">
            <p><strong>ID:</strong> {user.id}</p>
            <p><strong>Email:</strong> {user.email}</p>
            <p><strong>Created:</strong> {new Date(user.created_at).toLocaleString()}</p>
          </div>

          {/* Logout Button */}
          <button
            onClick={() => {
              localStorage.clear();
              window.location.href = "/login";
            }}
            className="logout-button"
          >
            Logout
          </button>
        </div>
      )}
    </div>
  );
};

export default Profile;
