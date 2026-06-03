import React from "react";
import DetailHero from "../ui/DetailHero";
import DetailsContent from "../ui/DetailsContent";
import { useLocation, Navigate } from "react-router-dom";

const NewsDetail = () => {
  const { state } = useLocation();
  const { article } = state;
  if (!state || !state.article) {
    return <Navigate to="/" replace />;
  }
  return (
    <>
      <DetailHero article={article} />
      <DetailsContent article={article} />
    </>
  );
};

export default NewsDetail;
