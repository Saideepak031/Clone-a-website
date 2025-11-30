import React from "react";

const INSIGHTS = [
  {
    tag: "Agentic AI",
    title: "Driving business value with AI-first operating models",
  },
  {
    tag: "Cloud",
    title: "How cloud-native platforms unlock speed and resilience",
  },
  {
    tag: "Banking",
    title: "Reimagining customer experience in digital banking",
  },
];

const Insights = () => {
  return (
    <section id="insights" className="insights">
      <div className="section-header">
        <h2>Featured insights</h2>
        <p>Perspectives from leaders, practitioners and partners.</p>
      </div>

      <div className="insights-row">
        {INSIGHTS.map((i) => (
          <article key={i.title} className="insight-card">
            <span className="insight-tag">{i.tag}</span>
            <h3>{i.title}</h3>
            <button className="link-button">Read more →</button>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Insights;
