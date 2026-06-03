import axios from "axios";
const API_KEY = import.meta.env.VITE_API_KEY;

const newsClient = axios.create({
  baseURL: "https://newsapi.org/v2",
  headers: {
    "X-Api-Key": API_KEY,
  },
});

export const getAllNews = async (params = {}) => {
  try {
    const response = await newsClient.get("/everything", { params });
    return response.data;
  } catch (error) {
    const msg = error.response?.data?.message || error.message;
    throw new Error(`${msg}`);
  }
};
