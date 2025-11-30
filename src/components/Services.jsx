import React from "react";

const SERVICES = [
  {
    title: "Cloud & Infrastructure",
    desc: "Modernize core systems with secure, scalable cloud platforms.",
  },
  {
    title: "AI & Data Analytics",
    desc: "Turn data into real-time insights and automated decisions.",
  },
  {
    title: "Digital Consulting",
    desc: "Reimagine experiences, products and business models.",
  },
  {
    title: "Cybersecurity",
    desc: "Protect your enterprise with zero-trust, end-to-end security.",
  },
];

const Services = () => {
  return (
    <section id="services" className="services">
      <div className="section-header">
        <h2>What we do</h2>
        <p>
          End-to-end technology and consulting services to help you build the
          business of tomorrow.
        </p>
      </div>

      <div className="services-grid">
        {SERVICES.map((s) => (
          <article key={s.title} className="service-card">
            <h3>{s.title}</h3>
            <p>{s.desc}</p>
            <button className="link-button">Learn more →</button>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Services;
