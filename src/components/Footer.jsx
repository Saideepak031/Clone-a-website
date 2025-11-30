import React from "react";

const Footer = () => {
  return (
    <footer className="footer" id="about">
      <div className="footer-top">
        <div>
          <h3>TechPro</h3>
          <p>
            A consulting-led, technology-powered partner for global enterprises.
          </p>
        </div>

        <div className="footer-columns">
          <div>
            <h4>Company</h4>
            <a href="#about">About</a>
            <a href="#careers">Careers</a>
            <a href="#news">Newsroom</a>
          </div>
          <div>
            <h4>Offerings</h4>
            <a href="#services">Consulting</a>
            <a href="#services">Technology</a>
            <a href="#services">Operations</a>
          </div>
          <div id="careers">
            <h4>Connect</h4>
            <a href="#contact">Contact</a>
            <a href="#contact">Locations</a>
            <a href="#contact">Partners</a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} TechPro. All rights reserved.</span>
        <div className="footer-bottom-links">
          <a href="#privacy">Privacy</a>
          <a href="#terms">Terms</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
