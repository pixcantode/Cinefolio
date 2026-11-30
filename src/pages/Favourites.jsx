import { useEffect, useState } from "react"
import Moviecard from "../components/Moviecard"
import { useMovieLists } from "../context/MovieListsContext"

function Favourites() {

    const { favourites, setFavourites } = useMovieLists()

    const [movies, setMovies] = useState([])

    const fetchFavourites = async () => {
        const promises = favourites.map(async (id) => {
            const response = await fetch(`https://api.themoviedb.org/3/movie/${id}?api_key=${import.meta.env.VITE_TMDB_API_KEY}`)
            const data = await response.json()
            return {
                id: data.id,
                title: data.original_title,
                year: data.release_date?.slice(0, 4) || "N/A",
                rating: data.vote_average.toFixed(1),
                poster: `https://image.tmdb.org/t/p/w500${data.poster_path}`
            }
        })
        const list = await Promise.all(promises)
        setMovies(list)
    }

    useEffect(() => {
        fetchFavourites()
    },[favourites])

    return (
        <div className="min-h-screen px-8 py-10">
            <div className="max-w-7xl mx-auto">

                <div className="mb-10">
                    <h1 className="font-title text-5xl text-[#172A46]">
                        My Favourites
                    </h1>
                    <p className="font-nunito text-[#172A46]/70 mt-2">
                        Movies you've decided to keep close.
                    </p>
                </div>

                {movies.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-24 text-center">
                        <h2 className="font-title text-3xl text-[#172A46]">
                            No favourites yet
                        </h2>
                        <p className="font-nunito text-[#172A46]/60 mt-2">
                            Start adding movies you love and they'll appear here.
                        </p>
                    </div>
                ) : (
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-x-6 gap-y-10">
                        {movies.map((movie) => (
                            <Moviecard
                                key={movie.id}
                                movie={movie}
                                favourites={favourites}
                                setFavourites={setFavourites}
                            />
                        ))}
                    </div>
                )}

            </div>
        </div>
    )
}

export default Favourites
