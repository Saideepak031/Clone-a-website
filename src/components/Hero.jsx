import React from "react";

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-content">
        <p className="hero-kicker">CONSULTING • CLOUD • AI</p>
        <h1>Accelerate your digital transformation journey.</h1>
        <p className="hero-subtitle">
          We blend consulting, engineering and AI to help enterprises reimagine
          business and unlock new growth.
        </p>

        <div className="hero-actions">
          <button className="btn-primary">Explore Solutions</button>
          <button className="btn-outline">Talk to an Expert</button>
        </div>

        <div className="hero-stats">
          <div>
            <h3>250+</h3>
            <p>Global clients</p>
          </div>
          <div>
            <h3>60+</h3>
            <p>Countries served</p>
          </div>
          <div>
            <h3>30+</h3>
            <p>Industry verticals</p>
          </div>
        </div>
      </div>

      <div className="hero-right">
        <div className="hero-card">
          <h3>Agentic AI for enterprises</h3>
          <p>
            Build responsible AI solutions that improve decisions, automation
            and customer experience.
          </p>
          <a href="#insights" className="hero-link">
            View AI insights →
          </a>
        </div>

        <div className="hero-gradient-circle" />
      </div>
    </section>
  );
};

export default Hero;
