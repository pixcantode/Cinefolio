function MovieInfo({ movie }) {
    return (
        <div className="px-8 -mt-2 pb-12">

            <div className="flex gap-8 max-w-6xl mx-auto">

                <img
                    src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                    className="w-64 h-96 object-cover rounded-xl shadow-xl"
                />

                <div className="flex-1 font-nunito">

                    <h1 className="font-title text-4xl font-bold text-[#172A46]">
                        {movie.title}
                    </h1>

                    {movie.tagline && (
                        <p className="text-gray-500 italic text-lg mt-1">
                            {movie.tagline}
                        </p>
                    )}

                    <p className="text-gray-700 text-lg mt-5 leading-relaxed max-w-3xl">
                        {movie.overview}
                    </p>

                    <div className="flex gap-6 mt-6 text-gray-700">
                        <p>⭐ {movie.vote_average.toFixed(1)}</p>
                        <p>📅 {movie.release_date}</p>
                        <p>⏱ {movie.runtime} min</p>
                        <p>🌐 {movie.original_language.toUpperCase()}</p>
                    </div>

                    <div className="mt-5">
                        <p className="font-bold text-[#172A46] mb-2">
                            Genres
                        </p>

                        <div className="flex gap-2 flex-wrap">
                            {movie.genres.map((genre) => (
                                <span
                                    key={genre.id}
                                    className="bg-[#172A46] text-white px-3 py-1 rounded-full text-sm"
                                >
                                    {genre.name}
                                </span>
                            ))}
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 mt-7 max-w-lg">

                        <div>
                            <p className="text-gray-500 text-sm">Budget</p>
                            <p className="font-semibold">
                                ${movie.budget.toLocaleString()}
                            </p>
                        </div>

                        <div>
                            <p className="text-gray-500 text-sm">Revenue</p>
                            <p className="font-semibold">
                                ${movie.revenue.toLocaleString()}
                            </p>
                        </div>

                    </div>

                    <div className="mt-6">
                        <p className="text-gray-500 text-sm">
                            Production Companies
                        </p>

                        <p className="font-semibold mt-1">
                            {movie.production_companies.map((company) => company.name).join(" • ")}
                        </p>
                    </div>

                    {movie.homepage && (
                        <a
                            href={movie.homepage}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-block mt-6 bg-[#172A46] text-white px-5 py-2 rounded-lg hover:bg-[#2d4668] transition"
                        >
                            Official Website
                        </a>     
                    )}
                    <button className="cursor-pointer mt-6 bg-[#172A46] text-white px-5 py-2 ml-4 rounded-lg hover:bg-[#2d4668] transition">Add to watchlist</button>

                </div>
            </div>

        </div>
    )
}

export default MovieInfo