import {createContext, useState, useContext, useEffect} from "react"
import { useAuth } from "./AuthContext"

const MovieContext = createContext()

export const useMovieContext = () => useContext(MovieContext)

export const MovieProvider = ({children}) => {
    const { user } = useAuth();
    const [favorites, setFavorites] = useState([])

    // Load favorites setiap usernya berubah
    useEffect(() => {
        if(!user) {
            // Reset saat logout
            setFavorites([]);
            return;
        }
        
        const storedFavs = localStorage.getItem(`favorites_${user.email}`)
        setFavorites(storedFavs ? JSON.parse(storedFavs):[])
    }, [user])
    
    // Save favorites per user
    useEffect(()=>{
        if(!user) return;

        localStorage.setItem(`favorites_${user.email}`, JSON.stringify(favorites))
    },[favorites, user])

    const addToFavorites = (movie) => {
        setFavorites(prev => [...prev, movie])
    }

    const removeFromFavorites = (movieId) => {
        setFavorites(prev => prev.filter(movie => movie.id !== movieId))
    }

    const isFavorite = (movieId) => {
        return favorites.some(movie => movie.id === movieId)
    }

    const value = {
        favorites,
        addToFavorites,
        removeFromFavorites,
        isFavorite
    }

    return <MovieContext.Provider value={value}>
        {children}
    </MovieContext.Provider>
}