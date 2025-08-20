import React from "react";
import '../styles/LandingPage.css';


function Header() {
  return (
    <header className="header">
      <div className="logo">Blognest</div>
      <div className="login">
        <button>Login</button>
      </div>
    </header>
  );
}

export default Header;
