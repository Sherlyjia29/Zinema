import { mapToMovie } from "../models/movie";

const API_KEY = "9d2f3f623f6a675185a8cd7249269ddc"
const BASE_URL = "https://api.themoviedb.org/3"

export const getPopularMovies = async () => {
    const response = await fetch(`${BASE_URL}/movie/popular?api_key=${API_KEY}`);
    const data = await response.json()
    return data.results.map((movie) => mapToMovie(movie));
};

export const searchMovies = async (query) => {
    const response = await fetch(
        `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(
            query
        )}`
    );
    const data = await response.json();
    return data.results.map((movie) => mapToMovie(movie));
    // Bisa langsung kayak gini data.results.map(mapToMovie) 
};