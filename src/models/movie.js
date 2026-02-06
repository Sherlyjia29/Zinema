export const mapToMovie = (apiMovie) => ({
    id: apiMovie.id,
    title: apiMovie.title,
    popularity: apiMovie.popularity,
    year: apiMovie.release_date?.split("-")[0],
    poster: apiMovie.poster_path
})