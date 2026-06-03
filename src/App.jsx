import React from "react";
import Footer from "./layout/Footer";
import Home from "./pages/Home";
import NewsDetail from "./pages/NewsDetail";


import Navbar from "./layout/Navbar";
import { BrowserRouter, Route, Router, Routes } from "react-router";

const App = () => {
  return (
    <BrowserRouter>
    <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/details" element={<NewsDetail />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
};

export default App;
