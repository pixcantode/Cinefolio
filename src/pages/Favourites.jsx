
import { useEffect, useState } from "react"
import Moviecard from "../components/Moviecard"
import { useMovieLists } from "../context/MovieListsContext"

function Favourites() {
    const { favourites } = useMovieLists()

    const [movies, setMovies] = useState([])

    useEffect(() => {
        const fetchFavourites = async () => {
            const promises = favourites.map(async (id) => {
                try {
                    const response = await fetch(
                        `https://api.themoviedb.org/3/movie/${id}?api_key=${import.meta.env.VITE_TMDB_API_KEY}`
                    )

                    if (!response.ok) return null

                    const data = await response.json()

                    return {
                        id: data.id,
                        title: data.original_title || data.title,
                        year: data.release_date?.slice(0, 4) || "N/A",
                        rating: data.vote_average?.toFixed(1) || "N/A",
                        poster: data.poster_path
                            ? `https://image.tmdb.org/t/p/w500${data.poster_path}`
                            : "https://placehold.co/500x750?text=No+Poster"
                    }
                } catch (error) {
                    console.error("Failed to fetch favourite:", error)
                    return null
                }
            })

            const list = await Promise.all(promises)
            setMovies(list.filter(Boolean))
        }

        fetchFavourites()
    }, [favourites])

    return (
        <div className="min-h-screen w-full px-4 sm:px-6 md:px-8 py-8 md:py-10">
            <div className="max-w-7xl mx-auto">

                <div className="mb-8 md:mb-10">
                    <h1 className="font-title text-3xl sm:text-4xl md:text-5xl text-[#172A46]">
                        My Favourites
                    </h1>

                    <p className="font-nunito text-[#172A46]/70 mt-2">
                        Movies you've decided to keep close.
                    </p>
                </div>

                {movies.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-20 md:py-24 text-center px-3">
                        <h2 className="font-title text-2xl sm:text-3xl text-[#172A46]">
                            No favourites yet
                        </h2>

                        <p className="font-nunito text-[#172A46]/60 mt-2">
                            Start adding movies you love and they'll appear here.
                        </p>
                    </div>
                ) : (
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-x-3 sm:gap-x-5 md:gap-x-6 gap-y-6 sm:gap-y-8 md:gap-y-10">
                        {movies.map((movie) => (
                            <Moviecard
                                key={movie.id}
                                movie={movie}
                            />
                        ))}
                    </div>
                )}

            </div>
        </div>
    )
}

export default Favourites
