import { useEffect, useState } from "react"
import { useMovieLists } from "../context/MovieListsContext"
import { updateMovieList } from "../utils/movieLists"
import { Star, CircleCheck, Bookmark } from "lucide-react"
import { Link } from "react-router-dom"

function MyLibrary() {
    const {
        watchlist,
        setWatchlist,
        watched,
        setWatched,
        rating
    } = useMovieLists()

    const [activeTab, setActiveTab] = useState("watchlist")
    const [movies, setMovies] = useState([])
    const [removingIds, setRemovingIds] = useState([])

    const currentList = activeTab === "watchlist" ? watchlist : watched

    useEffect(() => {
        const fetchMovies = async () => {
            const promises = currentList.map(async (id) => {
                const response = await fetch(
                    `https://api.themoviedb.org/3/movie/${id}?api_key=${import.meta.env.VITE_TMDB_API_KEY}`
                )

                if (!response.ok) return null

                const data = await response.json()

                return {
                    id: data.id,
                    title: data.original_title,
                    year: data.release_date?.slice(0, 4) || "N/A",
                    rating: data.vote_average?.toFixed(1) ?? "N/A",
                    poster: data.poster_path
                        ? `https://image.tmdb.org/t/p/w500${data.poster_path}`
                        : null,
                    overview: data.overview
                }
            })

            const list = await Promise.all(promises)
            setMovies(list.filter(Boolean))
        }

        fetchMovies()
    }, [currentList])

    const handleRemove = (movieId) => {
        if (removingIds.includes(movieId)) return

        setRemovingIds(prev => [...prev, movieId])

        setTimeout(async () => {
            try {
                const listName = activeTab
                await updateMovieList(listName, movieId, "remove")

                if (listName === "watchlist") {
                    setWatchlist(prev => prev.filter(id => id !== movieId))
                } else {
                    setWatched(prev => prev.filter(id => id !== movieId))
                }

                setMovies(prev => prev.filter(movie => movie.id !== movieId))
                setRemovingIds(prev => prev.filter(id => id !== movieId))
            } catch (error) {
                console.error("Failed to remove movie:", error)
                setRemovingIds(prev => prev.filter(id => id !== movieId))
            }
        }, 500)
    }

    return (
        <div className="min-h-screen w-full px-4 sm:px-6 md:px-8 py-8 md:py-10">
            <div className="max-w-5xl mx-auto">

                <div className="mb-8">
                    <h1 className="font-title text-3xl sm:text-4xl md:text-5xl text-[#172A46]">
                        My Library
                    </h1>
                    <p className="font-nunito text-[#172A46]/70 mt-2">
                        Your personal collection of movies.
                    </p>
                </div>

                <div className="flex gap-2 sm:gap-3 mb-8 md:mb-10 border-b border-[#172A46]/20">
                    <button
                        onClick={() => setActiveTab("watchlist")}
                        className={`cursor-pointer px-3 sm:px-5 py-3 font-nunito font-semibold text-sm sm:text-base transition-colors ${
                            activeTab === "watchlist"
                                ? "text-[#172A46] border-b-2 border-[#172A46]"
                                : "text-[#172A46]/50 hover:text-[#172A46]"
                        }`}
                    >
                        Watchlist ({watchlist.length})
                    </button>

                    <button
                        onClick={() => setActiveTab("watched")}
                        className={`cursor-pointer px-3 sm:px-5 py-3 font-nunito font-semibold text-sm sm:text-base transition-colors ${
                            activeTab === "watched"
                                ? "text-[#172A46] border-b-2 border-[#172A46]"
                                : "text-[#172A46]/50 hover:text-[#172A46]"
                        }`}
                    >
                        Watched ({watched.length})
                    </button>
                </div>

                {movies.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-20 md:py-24 text-center px-3">
                        <h2 className="font-title text-2xl sm:text-3xl text-[#172A46]">
                            {activeTab === "watchlist"
                                ? "Your watchlist is empty"
                                : "No watched movies yet"}
                        </h2>
                        <p className="font-nunito text-[#172A46]/60 mt-2">
                            {activeTab === "watchlist"
                                ? "Add movies you want to watch and they'll appear here."
                                : "Movies you mark as watched will appear here."}
                        </p>
                    </div>
                ) : (
                    <div className="flex flex-col gap-4 sm:gap-5">
                        {movies.map((movie) => {
                            const isRemoving = removingIds.includes(movie.id)

                            return (
                                <div
                                    key={movie.id}
                                    className="group flex flex-col sm:flex-row gap-4 sm:gap-5 items-start sm:items-center bg-white rounded-xl p-3 sm:p-4 shadow-sm border border-[#172A46]/10 transition-all duration-300 hover:shadow-xl hover:bg-[#f8fafc]"
                                >
                                    <Link
                                        to={`/movie/${movie.id}`}
                                        className="flex gap-4 sm:gap-5 items-center flex-1 min-w-0 w-full"
                                    >
                                        <img
                                            src={movie.poster}
                                            alt={movie.title}
                                            className="w-20 h-28 sm:w-24 sm:h-32 object-cover rounded-lg shrink-0"
                                        />

                                        <div className="flex-1 min-w-0">
                                            <h2 className="font-title text-xl sm:text-2xl text-[#172A46] break-words">
                                                {movie.title}
                                            </h2>

                                            <div className="flex flex-wrap items-center gap-3 sm:gap-4 mt-2 font-nunito text-sm text-[#172A46]/60">
                                                <span>{movie.year}</span>
                                                <span className="flex items-center gap-1">
                                                    <Star size={15} className="fill-yellow-400 text-yellow-400 shrink-0" />
                                                    {movie.rating}
                                                </span>
                                            </div>

                                            <p className="hidden sm:block font-nunito text-sm text-[#172A46]/70 mt-3 max-h-0 overflow-hidden opacity-0 transition-all duration-300 group-hover:max-h-20 group-hover:opacity-100">
                                                {movie.overview || "No description available."}
                                            </p>
                                        </div>
                                    </Link>

                                    <div className="flex items-center justify-between sm:justify-end gap-3 w-full sm:w-auto sm:shrink-0 border-t sm:border-t-0 border-[#172A46]/10 pt-3 sm:pt-0">
                                        {activeTab === "watched" && (
                                            <p className="font-nunito text-sm text-[#172A46]/70">
                                                Your rating: <span className="font-semibold text-[#172A46]">
                                                    {rating?.[movie.id]
                                                        ? `${rating[movie.id]}/5`
                                                        : "Not rated yet"}
                                                </span>
                                            </p>
                                        )}

                                        <button
                                            title={activeTab === "watched" ? "Watched" : "In Watchlist"}
                                            onClick={() => handleRemove(movie.id)}
                                            disabled={isRemoving}
                                            aria-label={activeTab === "watched" ? "Remove from watched" : "Remove from watchlist"}
                                            className="cursor-pointer p-2 rounded-full hover:bg-[#DCE3EA] transition-all duration-300 hover:scale-110 disabled:cursor-wait shrink-0"
                                        >
                                            {activeTab === "watched" ? (
                                                <CircleCheck
                                                    size={25}
                                                    className={`transition-colors duration-300 ${
                                                        isRemoving
                                                            ? "text-[#172A46]/40"
                                                            : "text-green-600 fill-green-600"
                                                    }`}
                                                    fill={isRemoving ? "none" : "currentColor"}
                                                    stroke={isRemoving ? "currentColor" : "white"}
                                                />
                                            ) : (
                                                <Bookmark
                                                    size={25}
                                                    className={`transition-colors duration-300 ${
                                                        isRemoving
                                                            ? "text-[#172A46]/40"
                                                            : "text-[#2d4668] fill-[#2d4668]"
                                                    }`}
                                                />
                                            )}
                                        </button>
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                )}

            </div>
        </div>
    )
}

export default MyLibrary
