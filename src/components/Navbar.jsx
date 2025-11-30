import React from "react";

const Navbar = () => {
  return (
    <header className="nav">
      <div className="nav-left">
        <span className="nav-logo-circle" />
        <span className="nav-brand">TechPro</span>
      </div>

      <nav className="nav-links">
        <a href="#services">Services</a>
        <a href="#insights">Insights</a>
        <a href="#about">About</a>
        <a href="#careers">Careers</a>
      </nav>

      <button className="nav-cta">Contact Us</button>
    </header>
  );
};

export default Navbar;
