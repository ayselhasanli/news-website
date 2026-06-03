import React from "react";
import Navbar from "../layout/Navbar";
import Hero from "../components/Hero";
import Banner from "../components/Banner";
import MainContent from "../components/MainContent";
import Footer from "../layout/Footer";


const Home = () => {
  return (
    <div>
      <Hero />
      <Banner />
      <MainContent />
    </div>
  );
};

export default Home;
