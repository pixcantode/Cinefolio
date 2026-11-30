import { Search } from "lucide-react"
import Moviecard from "../components/Moviecard"
import { useEffect, useState } from "react"
import { useMovieLists } from "../context/MovieListsContext"

function Home(){

    const { favourites, setFavourites } = useMovieLists()

    const [search,setSearch] = useState("")
    const [movies,setMovies] = useState([])
    const [benchmark,setBenchmark] = useState("")
    const [loading, setLoading] = useState(false)

    const performSearch = async(search,signal) => {
        setLoading(true)
        try{
            let response = await fetch(`https://api.themoviedb.org/3/search/movie?api_key=${import.meta.env.VITE_TMDB_API_KEY}&query=${search}`, {signal})
            let data = await response.json()
            console.log(data.results)
            const results = data.results.map((movie) => ({
                id: movie.id,
                title : movie.title,
                year : movie.release_date ? movie.release_date.slice(0, 4) : "N/A",
                rating : movie.vote_average.toFixed(1),
                poster : `https://image.tmdb.org/t/p/w500${movie.poster_path}`,
            }))
            setMovies(results)
        }catch(e){
            if(e.name !== "AbortError" ) console.log("Error")
        }finally{
            setLoading(false)
        }
    }

    const fetchTopMovies = async() => {
        if(!search){
            let response = await fetch(`https://api.themoviedb.org/3/trending/movie/day?api_key=${import.meta.env.VITE_TMDB_API_KEY}`)
            let data = await response.json()
            console.log(data)
            const topresults = data.results.map((movie) => ({
                id : movie.id,
                title : movie.title,
                year : movie.release_date ? movie.release_date.slice(0, 4) : "N/A",
                rating : movie.vote_average.toFixed(1),
                poster : movie.poster_path ? `https://image.tmdb.org/t/p/w500${movie.poster_path}` : "https://placehold.co/300x450",
            }))
            setMovies(topresults)
        }
    }

    useEffect(() => {
        fetchTopMovies()
    },[])

    useEffect(() => {
        const controller = new AbortController()

        const timer = setTimeout(() => {
            if(search){
                performSearch(search, controller.signal)
                setBenchmark(`Showing results for: ${search}`)
            } else {
                setBenchmark("Trending Movies Today")
                fetchTopMovies()
            }
        }, 500)

        return () => {
            clearTimeout(timer)
            controller.abort()
        }
    },[search])

    return(
        <main className="bg-[#DCE3EA] min-h-screen w-full overflow-x-hidden">
            <div className="flex flex-col justify-center items-center">
                <div className="flex mt-5 w-full justify-center items-center">
                    <h1 className="font-nunito text-2xl sm:text-3xl lg:text-5xl text-center select-none mt-1 px-3">Your One-Stop Movie Catalogue</h1>
                </div>
                <div className="flex mt-12 items-center w-15/16 ring-2 ring-gray-500 bg-white rounded-lg shadow-md">
                    <Search className="ml-3 text-gray-500 cursor-pointer"/>
                    <input
                        type="text"
                        className="w-full placeholder-gray-300 py-2 px-4 text-xl outline-none"
                        placeholder="Search for a movie"
                        value={search}
                        onChange={(e) => {setSearch(e.target.value); setLoading(true)}}
                    />
                </div>
                <div className="mt-7 font-nunito text-xl sm:text-2xl lg:text-4xl text-center px-3">
                    <h1>{benchmark}</h1>
                </div>
                {loading && (
                    <p className="mt-8 font-nunito text-2xl text-gray-600">
                        Loading movies...
                    </p>
                )}
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-6 mt-8 w-full px-3 sm:px-5">
                    {movies.map((movie) => (
                        <Moviecard key={movie.id} movie={movie} favourites={favourites} setFavourites={setFavourites}/>
                    ))}
                </div>
                {!loading && search && movies.length === 0 && (
                    <p className="mt-8 font-nunito text-2xl text-gray-600">
                        No movies found for "{search}"
                    </p>
                )}
            </div>
        </main>
    )
}

export default Home
