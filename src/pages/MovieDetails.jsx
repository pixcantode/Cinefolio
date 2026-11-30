import { useParams } from "react-router-dom"
import { useEffect, useState } from "react"
import { Star, Trash2, Pencil } from "lucide-react"
import { useMovieLists } from "../context/MovieListsContext"
import { updateMovieList, updateMovieRating } from "../utils/movieLists"
import { useAuth } from "../context/AuthContext"
import Moviecard from "../components/Moviecard"

function MovieDetails(){
    const { isLoggedIn, openLoginPrompt } = useAuth()

    const movieID = useParams()
    const arr = [1,2,3,4,5]
    const {
        favourites,
        setFavourites,
        watchlist,
        setWatchlist,
        watched,
        setWatched,
        rating,
        setRating
    } = useMovieLists()

    const [movie, setMovie] = useState(null)
    const [cast, setCast] = useState([])
    const [trailerKey, setTrailerKey] = useState(null)
    const [showTrailer, setShowTrailer] = useState(false)
    const [hoverRating, setHoverRating] = useState(0)
    const [review, setReview] = useState("")
    const [serverReviews, setServerReviews] = useState([])
    const [isEditing, setIsEditing] = useState(false)
    const [recommendations, setRecommendations] = useState([])
    const [reviews, setReviews] = useState(() => {
        const saved = localStorage.getItem("reviews")
        return saved ? JSON.parse(saved) : {}
    })

    const fetchDetails = async () =>{
        let response = await fetch(`https://api.themoviedb.org/3/movie/${movieID.id}?api_key=${import.meta.env.VITE_TMDB_API_KEY}`)
        let data = await response.json()
        setMovie(data)

        const castResponse = await fetch(`https://api.themoviedb.org/3/movie/${movieID.id}/credits?api_key=${import.meta.env.VITE_TMDB_API_KEY}`)
        const castData = await castResponse.json()
        setCast(castData.cast.slice(0, 15))

        const trailerResponse = await fetch(`https://api.themoviedb.org/3/movie/${movieID.id}/videos?api_key=${import.meta.env.VITE_TMDB_API_KEY}`)
        const trailerData = await trailerResponse.json()
        const trailer = trailerData.results.find((video) => video.site === "YouTube" && video.type === "Trailer")
        setTrailerKey(trailer?.key ?? null)

        const recommendationResponse = await fetch(`https://api.themoviedb.org/3/movie/${movieID.id}/recommendations?api_key=${import.meta.env.VITE_TMDB_API_KEY}`)
        const recommendationData = await recommendationResponse.json()

        setRecommendations(
            (recommendationData.results || [])
                .filter(item => item.poster_path)
                .slice(0, 10)
                .map(item => ({
                    id: item.id,
                    title: item.title,
                    year: item.release_date?.slice(0, 4) || "—",
                    rating: item.vote_average?.toFixed(1) || "—",
                    poster: `https://image.tmdb.org/t/p/w500${item.poster_path}`
                }))
        )
    }

    const trailerVideo = `https://www.youtube.com/embed/${trailerKey}`

    useEffect(() =>{
        setMovie(null)
        setShowTrailer(false)
        fetchDetails()
    },[movieID.id])

    useEffect(() => {
        fetch(`${import.meta.env.VITE_API_URL}/api/reviews/${movieID.id}`)
            .then(res => res.json())
            .then(data => {
                console.log("Reviews response:", data)
                setServerReviews(Array.isArray(data) ? data : [])
            })
            .catch(err => console.log(err))
    }, [movieID.id])

    const addFavourite = async () => {
        if (!isLoggedIn) {
            openLoginPrompt()
            return
        }
        const action = favourites.includes(movie.id) ? "remove" : "add"

        try {
            await updateMovieList("favourites", movie.id, action)

            setFavourites(prev =>
                action === "add"
                    ? [...prev, movie.id]
                    : prev.filter(id => id !== movie.id)
            )
        } catch (err) {
            console.log(err)
            alert("Failed to update favourites")
        }
    }

    const addWatchlist = async () => {
        if (!isLoggedIn) {
            openLoginPrompt()
            return
        }
        const action = watchlist.includes(movie.id) ? "remove" : "add"

        try {
            await updateMovieList("watchlist", movie.id, action)

            setWatchlist(prev =>
                action === "add"
                    ? [...prev, movie.id]
                    : prev.filter(id => id !== movie.id)
            )
        } catch (err) {
            console.log(err)
            alert("Failed to update watchlist")
        }
    }

    const addWatched = async () => {
        if (!isLoggedIn) {
            openLoginPrompt()
            return
        }
        const action = watched.includes(movie.id) ? "remove" : "add"

        try {
            await updateMovieList("watched", movie.id, action)

            setWatched(prev =>
                action === "add"
                    ? [...prev, movie.id]
                    : prev.filter(id => id !== movie.id)
            )
        } catch (err) {
            console.log(err)
            alert("Failed to update watched list")
        }
    }

    const addRating = async (number) => {
        if (!isLoggedIn) {
            openLoginPrompt()
            return
        }
        const newRating = rating[movie.id] === number ? null : number

        try {
            await updateMovieRating(movie.id, newRating)

            setRating(prev => ({
                ...prev,
                [movie.id]: newRating
            }))
        } catch (err) {
            console.log(err)
            alert("Failed to update rating")
        }
    }

    const movieRating = rating[movieID.id]

    const saveReview = async () => {
        if (!rating[movieID.id]) {
            alert("Please select a rating before submitting your review!")
            return
        }

        const token = localStorage.getItem("token")

        if (!isLoggedIn) {
            openLoginPrompt()
            return
        }

        try {
            const response = await fetch(
                isEditing
                    ? `${import.meta.env.VITE_API_URL}/api/reviews/${movieID.id}`
                    : `${import.meta.env.VITE_API_URL}/api/reviews`,
                {
                    method: isEditing ? "PATCH" : "POST",
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization": `Bearer ${token}`
                    },
                    body: JSON.stringify({
                        movieId: movieID.id,
                        movie: movie.title,
                        rating: rating[movieID.id],
                        review: review
                    })
                }
            )

            const data = await response.json()
            console.log(data)

            if (response.ok) {
                setServerReviews(prev => {
                    const exists = prev.some(item => item.movieId === data.review.movieId)

                    if (exists) {
                        return prev.map(item =>
                            item.movieId === data.review.movieId ? data.review : item
                        )
                    }

                    return [...prev, data.review]
                })

                setIsEditing(false)
                setReview("")
            }
        } catch (err) {
            console.log(err)
        }
    }

    const deleteReview = async () => {
        const token = localStorage.getItem("token")

        if (!isLoggedIn) {
            openLoginPrompt()
            return
        }

        try {
            const response = await fetch(
                `${import.meta.env.VITE_API_URL}/api/reviews/${movieID.id}`,
                {
                    method: "DELETE",
                    headers: {
                        "Authorization": `Bearer ${token}`
                    }
                }
            )

            const data = await response.json()
            console.log(data)

            if (response.ok) {
                setServerReviews([])
            }
        } catch (err) {
            console.log(err)
        }
    }

    if (!movie) {
        return <p>Loading movie...</p>
    }

    return (
        <div className="min-h-screen w-full overflow-x-hidden bg-[#DCE3EA] text-[#172A46]">

            <section className="relative overflow-hidden">
                <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{
                        backgroundImage: `url(https://image.tmdb.org/t/p/w1280${movie.backdrop_path})`
                    }}
                />

                <div className="absolute inset-0 bg-[#172A46]/75" />

                <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 py-8 md:py-10">
                    <div className="grid grid-cols-1 md:grid-cols-[180px_minmax(0,1fr)] lg:grid-cols-[180px_minmax(0,1fr)_250px] gap-6 md:gap-8 items-start">

                        <img
                            src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                            alt={movie.title}
                            className="w-40 sm:w-48 md:w-full mx-auto md:mx-0 rounded-xl shadow-xl"
                        />

                        <div className="min-w-0 text-white pt-2">
                            <h1 className="font-title text-3xl sm:text-4xl md:text-5xl mb-2 wrap-break-word">
                                {movie.title}
                            </h1>

                            {movie.tagline && (
                                <p className="italic text-white/70 mb-4">
                                    {movie.tagline}
                                </p>
                            )}

                            <div className="flex flex-wrap gap-3 text-sm mb-5">
                                <span>★ {movie.vote_average?.toFixed(1)}</span>
                                <span>·</span>
                                <span>{movie.release_date?.slice(0, 4)}</span>
                                <span>·</span>
                                <span>{movie.runtime ? `${Math.floor(movie.runtime / 60)}h ${movie.runtime % 60}m` : "—"}</span>
                            </div>

                            <div className="flex flex-wrap gap-2 mb-5">
                                {movie.genres?.map((genre) => (
                                    <span
                                        key={genre.id}
                                        className="px-3 py-1 rounded-full bg-white/15 text-sm"
                                    >
                                        {genre.name}
                                    </span>
                                ))}
                            </div>

                            <p className="text-white/85 leading-relaxed max-w-2xl">
                                {movie.overview}
                            </p>

                            <div className="flex flex-wrap gap-3 mt-6">
                                <button
                                    onClick={addFavourite}
                                    className="px-4 py-2 rounded-lg bg-white text-[#172A46] cursor-pointer hover:font-medium"
                                >
                                    {favourites.includes(movie.id) ? "♥ Favourited" : "♡ Favourite"}
                                </button>

                                <button
                                    className={`px-4 py-2 rounded-lg ${watchlist.includes(movie.id) ? "bg-white text-[#172A46]" : "bg-white/15 text-white"} hover:font-medium cursor-pointer`}
                                    onClick={addWatchlist}
                                >
                                    {watchlist.includes(movie.id) ? "✓ In Watchlist" : "+ Watchlist"}
                                </button>

                                <button
                                    className={`px-4 py-2 rounded-lg cursor-pointer hover:font-medium ${watched.includes(movie.id) ? "bg-white text-[#172A46]" : "bg-white/15 text-white"}`}
                                    onClick={addWatched}
                                >
                                    {watched.includes(movie.id) ? "✓ Watched" : "+ Watched"}
                                </button>
                            </div>
                        </div>

                        <div className="min-w-0 text-white pt-2 md:col-span-2 lg:col-span-1">
                            <h2 className="font-title text-2xl mb-3">Cast</h2>

                            <div className="h-64 overflow-y-auto hide-scrollbar rounded-xl bg-black/20 p-3 space-y-3">
                                {cast.map((actor) => (
                                    <div
                                        key={actor.cast_id ?? actor.credit_id}
                                        className="flex items-center gap-3 rounded-lg bg-[#172A46]/80 p-2"
                                    >
                                        <img
                                            src={
                                                actor.profile_path
                                                    ? `https://image.tmdb.org/t/p/w185${actor.profile_path}`
                                                    : "https://placehold.co/80x80?text=No+Photo"
                                            }
                                            alt={actor.name}
                                            className="w-10 h-10 rounded-full object-cover shrink-0"
                                        />

                                        <div className="min-w-0 text-white">
                                            <p className="text-sm font-medium leading-4 truncate">{actor.name}</p>
                                            <p className="text-xs leading-4 text-white/60 truncate">{actor.character}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                    </div>
                </div>
            </section>

            <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 py-6 md:py-8">
                <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] gap-6">

                    <div className="min-w-0 bg-white/40 rounded-xl p-4 sm:p-6">
                        <h2 className="font-title text-2xl mb-5">
                            Movie Info
                        </h2>

                        <div className="grid grid-cols-2 md:grid-cols-3 gap-5 text-sm">
                            <div>
                                <p className="text-gray-500">Release</p>
                                <p>{movie.release_date || "—"}</p>
                            </div>

                            <div>
                                <p className="text-gray-500">Runtime</p>
                                <p>{movie.runtime ? `${Math.floor(movie.runtime / 60)}h ${movie.runtime % 60}m` : "—"}</p>
                            </div>

                            <div>
                                <p className="text-gray-500">Language</p>
                                <p>{movie.original_language || "—"}</p>
                            </div>

                            <div>
                                <p className="text-gray-500">Status</p>
                                <p>{movie.status || "—"}</p>
                            </div>

                            <div>
                                <p className="text-gray-500">Budget</p>
                                <p>{movie.budget ? `$${movie.budget.toLocaleString()}` : "—"}</p>
                            </div>

                            <div>
                                <p className="text-gray-500">Revenue</p>
                                <p>{movie.revenue ? `$${movie.revenue.toLocaleString()}` : "—"}</p>
                            </div>

                            <div className="col-span-2 md:col-span-1">
                                <p className="text-gray-500">Production</p>
                                <p>{movie.production_companies?.[0]?.name || "—"}</p>
                            </div>
                        </div>

                        <button
                            className="mt-6 px-5 py-2 rounded-lg bg-[#172A46] hover:font-medium text-white cursor-pointer disabled:opacity-50"
                            disabled={!trailerKey}
                            onClick={() => setShowTrailer(!showTrailer)}
                        >
                            {trailerKey ? "▶ Watch Trailer" : "Trailer unavailable"}
                        </button>
                    </div>

                    <div className="min-w-0 flex flex-col gap-6">
                        <div className="bg-white/40 rounded-xl p-5">
                            <h2 className="font-title text-2xl mb-3">
                                Your Rating
                            </h2>

                            <div className="flex flex-wrap gap-2">
                                {arr.map((number) => (
                                    <div
                                        key={number}
                                        onMouseEnter={() => setHoverRating(number)}
                                        onMouseLeave={() => setHoverRating(0)}
                                    >
                                        <Star
                                            size={24}
                                            fill={number <= (hoverRating || movieRating) ? "gold" : "none"}
                                            className={`cursor-pointer transition-all duration-200 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${number <= hoverRating ? "scale-110" : ""}`}
                                            onClick={() => addRating(number)}
                                        />
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="bg-white/40 rounded-xl p-4 sm:p-5 flex-1">
                            <h2 className="font-title text-2xl mb-4">
                                Your Review
                            </h2>

                            <textarea
                                value={review}
                                onChange={(e) => setReview(e.target.value)}
                                placeholder="Write a review..."
                                className="w-full h-24 rounded-lg p-3 bg-white/70 outline-none resize-none"
                            />

                            <button
                                onClick={saveReview}
                                className="mt-3 px-4 py-2 rounded-lg bg-[#172A46] cursor-pointer text-white hover:bg-[#2d4668] transition-colors duration-200"
                            >
                                {isEditing ? "Update Review" : "Submit Review"}
                            </button>
                        </div>
                    </div>

                    {showTrailer && trailerKey && (
                        <div className="lg:col-span-2 min-w-0">
                            <iframe
                                src={trailerVideo}
                                title="Movie trailer"
                                className="w-full aspect-video rounded-xl"
                                allowFullScreen
                            />
                        </div>
                    )}

                </div>
            </section>

            <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 pb-10">
                <h2 className="font-title text-2xl mb-5">
                    More Like This
                </h2>

                {recommendations.length === 0 ? (
                    <p className="text-gray-500">
                        No recommendations available for this movie.
                    </p>
                ) : (
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-5">
                        {recommendations.map(item => (
                            <Moviecard key={item.id} movie={item} />
                        ))}
                    </div>
                )}
            </section>

            <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 pb-10">
                <h2 className="font-title text-2xl mb-5">
                    Community Reviews
                </h2>

                {serverReviews.length === 0 ? (
                    <p className="text-gray-500">
                        No reviews yet. Be the first to review this movie!
                    </p>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {serverReviews.map((item) => (
                            <div
                                key={item._id}
                                className="min-w-0 bg-white/50 rounded-xl p-4 sm:p-5"
                            >
                                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 mb-3">
                                    <h3 className="font-semibold wrap-break-word">{item.movie}</h3>

                                    <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                                        <span>★ {item.rating}/5</span>

                                        <button
                                            onClick={deleteReview}
                                            className="flex items-center cursor-pointer gap-1.5 text-sm text-red-500 hover:text-red-700 hover:bg-red-50 px-3 py-1.5 rounded-lg transition-colors"
                                        >
                                            <Trash2 size={15} />
                                            Delete
                                        </button>

                                        <button
                                            onClick={() => {
                                                setIsEditing(true)
                                                setReview(item.review)
                                                setRating(prev => ({
                                                    ...prev,
                                                    [movieID.id]: item.rating
                                                }))
                                            }}
                                            className="flex items-center text-blue-600 text-sm cursor-pointer gap-1.5 hover:bg-blue-300 hover:text-blue-700 py-1.5 px-3 rounded-lg transition-colors"
                                        >
                                            <Pencil size={14} />
                                            Edit
                                        </button>
                                    </div>
                                </div>

                                <p className="text-gray-700 wrap-break-word">
                                    {item.review}
                                </p>
                            </div>
                        ))}
                    </div>
                )}
            </section>

        </div>
    )
}

export default MovieDetails
