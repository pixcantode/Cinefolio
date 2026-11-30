import { createContext, useContext, useState, useEffect } from "react"
import { useAuth } from "./AuthContext"

const MovieListsContext = createContext()

export function MovieListsProvider({ children }) {
    const { token, isLoggedIn } = useAuth()

    const [favourites, setFavourites] = useState([])
    const [watchlist, setWatchlist] = useState([])
    const [watched, setWatched] = useState([])
    const [rating, setRating] = useState({})

    useEffect(() => {
        const fetchLists = async () => {
            try {
                const response = await fetch(`${import.meta.env.VITE_API_URL}/api/lists`, {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                })

                if (!response.ok) {
                    throw new Error("Failed to fetch movie lists")
                }

                const data = await response.json()

                setFavourites(data.favourites)
                setWatchlist(data.watchlist)
                setWatched(data.watched)
                setRating(Object.fromEntries(data.ratings || []))
            } catch (err) {
                console.log(err)
            }
        }

        if (isLoggedIn) {
            fetchLists()
        } else {
            setFavourites([])
            setWatchlist([])
            setWatched([])
            setRating({})
        }
    }, [isLoggedIn, token])

    return (
        <MovieListsContext.Provider value={{
            favourites,
            setFavourites,
            watchlist,
            setWatchlist,
            watched,
            setWatched,
            rating,
            setRating
        }}>
            {children}
        </MovieListsContext.Provider>
    )
}

export function useMovieLists() {
    return useContext(MovieListsContext)
}
