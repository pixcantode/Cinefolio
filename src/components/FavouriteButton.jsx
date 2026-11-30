import { Heart } from "lucide-react"
import { useMovieLists } from "../context/MovieListsContext"
import { updateMovieList } from "../utils/movieLists"
import { useAuth } from "../context/AuthContext"

function FavouriteButton({movie}){
    const { isLoggedIn, openLoginPrompt } = useAuth()
    const { favourites, setFavourites } = useMovieLists()

    const isFavourite = favourites.includes(movie.id)

    const addFavourite = async () => {
        if (!isLoggedIn) {
            openLoginPrompt()
            return
        }
        const action = isFavourite ? "remove" : "add"

        try {
            await updateMovieList("favourites", movie.id, action)

            if (action === "remove") {
                setFavourites(prev => prev.filter(id => id !== movie.id))
            } else {
                setFavourites(prev => [...prev, movie.id])
            }
        } catch (err) {
            console.log(err)
            alert("Failed to update favourites. Please try again.")
        }
    }

    return(
        <button onClick={addFavourite} className="absolute top-4 right-2 p-2 rounded-full bg-black/50 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-all duration-200 cursor-pointer hover:bg-black/70 hover:scale-110">
            <Heart 
                size={22}
                className={isFavourite ? "text-red-500" : "text-white"}
                fill={isFavourite ? "currentColor" : "none"}
            />
        </button>
    )
}

export default FavouriteButton
