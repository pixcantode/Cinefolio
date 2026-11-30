import { Link } from "react-router-dom"
import FavouriteButton from "./FavouriteButton"


function Moviecard({movie}){

    return(
        <main className="relative group hover:scale-105 transition-transform duration-200 overflow-hidden w-50">
            <Link to={`/movie/${movie.id}`} className="flex flex-col ml-3 gap-1 font-nunito mt-2 shadow-lg rounded-lg cursor-pointer overflow-hidden">
                <img 
                    src={movie.poster}
                    alt="movie poster"
                    className="w-full h-75 rounded-lg"
                />

                <div className="ml-2">
                    <h3 className="text-xl text-center">{movie.title}</h3>
                    <p className="text-s text-center">{movie.year} . ⭐{movie.rating}</p>
                </div>
            </Link>

            <FavouriteButton movie={movie}/>
        </main>
    )
}

export default Moviecard
