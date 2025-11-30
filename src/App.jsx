import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Insights from "./components/Insights";
import Footer from "./components/Footer";
import "./App.css";

const App = () => {
  return (
    <div className="app">
      <Navbar />
      <Hero />
      <Services />
      <Insights />
      <Footer />
    </div>
  );
};

export default App;
