import MovieCard  from "../components/MovieCard";
import {useState, useEffect} from "react";
import {searchMovies, getPopularMovies} from "../services/api";
import "../css/Home.css";

function Home(){
    const [searchQuery, setSearchQuery] = useState("");
    
    // Pakai state, jadi kalau ada list movie nambah dia bisa re-render
    const [movies, setMovies] = useState([]);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadPopularMovies = async () => {
            try{
                const popularMovies = await getPopularMovies()
                setMovies(popularMovies)
            } catch (err) {
                console.log(err)
                setError("Failed to load movies...")
            }
            finally {
                setLoading(false)
            }
        }

        loadPopularMovies()
    }, [])
    
    //Tanpa API
    // const movies = [
    //     {id: 1, title: "Vampire Diaries", release_date: "2020"},
    //     {id: 2, title: "John Wick", release_date: "2021"},
    //     {id: 3, title: "Our Times", release_date: "2018"},
    // ];

    const handleSearch = async (e) => {
        e.preventDefault()
        if(!searchQuery.trim()) return
        if(loading) return
        setLoading(true)
        try{
            const searchResults = await searchMovies(searchQuery)
            setMovies(searchResults)
            setError(null)
        }catch(err){
            console.log(err)
            setError("Failed to search movies...")
        }finally{
            setLoading(false)
        }
    };
 
    return(
        <div className="home">
            <form onSubmit={handleSearch} className="search-form">
                <input 
                    type="text" 
                    placeholder="Search for movies..." 
                    className="search-input"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                />
                <button type="submit" className="search-button">Search</button>
          </form>

             {/* .map will iterate the movies */}
            
            {error && <div className="error-message">{error}</div>}
            {loading ? (
                <div className="loading">Loading...</div>
            ):(
                <div className="movies-grid">
                {movies.map((movie) => (
                    <MovieCard movie={movie} key={movie.id}/>
                ))}
            </div>
            )}
        </div>
    );
}

export default Home