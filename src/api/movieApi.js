const API_KEY = "b0d60e05";
const BASE_URL = "https://www.omdbapi.com/";

export const searchMoviesAPI = async (query) => {
  const res = await fetch(`${BASE_URL}?s=${query}&apikey=${API_KEY}`);
  return res.json();
};

export const getMovieDetailsAPI = async (id) => {
  const res = await fetch(`${BASE_URL}?i=${id}&apikey=${API_KEY}`);
  return res.json();
};