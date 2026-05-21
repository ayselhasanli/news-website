import React from "react";
import Navbar from "./layout/Navbar";
import Hero from "./components/Hero";
import Banner from "./components/Banner";
import MainContent from "./components/MainContent";

const App = () => {
  return (
    <div>
      <Navbar/>
      <Hero/>
      <Banner/>
      <MainContent/>
    </div>
  );
};

export default App;
