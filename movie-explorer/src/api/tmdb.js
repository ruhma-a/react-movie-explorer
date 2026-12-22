import axios from "axios";

// Calls our own server function (api/movies.js), which holds the TMDB token.
const getMovies = (params, signal) =>
  axios.get("/api/movies", { params, signal }).then((res) => res.data.results);

export const getPopularMovies = (page = 1, signal) => getMovies({ page }, signal);

export const searchMovies = (query, page = 1, signal) =>
  getMovies({ query, page }, signal);
