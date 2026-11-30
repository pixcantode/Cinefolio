import { Link } from "react-router-dom"
import FavouriteButton from "./FavouriteButton"

function Moviecard({movie}){

    return(
        <main className="relative group hover:scale-105 transition-transform duration-200 overflow-hidden w-full min-w-0">
            <Link to={`/movie/${movie.id}`} className="flex flex-col gap-1 font-nunito mt-2 shadow-lg rounded-lg cursor-pointer overflow-hidden">
                <img 
                    src={movie.poster}
                    alt="movie poster"
                    className="w-full aspect-2/3 object-cover rounded-lg"
                />

                <div className="px-1 min-w-0">
                    <h3 className="text-sm sm:text-base lg:text-xl text-center wrap-break-word">{movie.title}</h3>
                    <p className="text-xs sm:text-sm text-center">{movie.year} · ⭐{movie.rating}</p>
                </div>
            </Link>

            <FavouriteButton movie={movie}/>
        </main>
    )
}

export default Moviecard
