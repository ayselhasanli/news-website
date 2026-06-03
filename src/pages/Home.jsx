import React from "react";
import Navbar from "../layout/Navbar";
import Hero from "../components/Hero";
import Banner from "../components/Banner";
import MainContent from "../components/MainContent";
import Footer from "../layout/Footer";
import { getAllNews } from "../services/newsService";
import { useState, useEffect } from "react";


const Home = () => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const data = await getAllNews({
          q: "artificial intelligence",
        });
        setArticles(data.articles);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) return <p>Yüklənir...</p>;
  if (error) return <p>Xəta: {error}</p>;
  return (
    <div>
      <Hero articles={articles} />
      <Banner />
      <MainContent articles={articles} />
    </div>
  );
};

export default Home;
