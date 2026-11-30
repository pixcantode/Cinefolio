export async function updateMovieList(listName, movieId, action) {
    const token = localStorage.getItem("token")

    const response = await fetch(`${import.meta.env.VITE_API_URL}/api/lists`, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
            listName,
            movieId,
            action
        })
    })

    const data = await response.json()

    if (!response.ok) {
        throw new Error(data.message || "Failed to update movie list")
    }

    return data
}


export async function updateMovieRating(movieId, rating) {
    const token = localStorage.getItem("token")

    const response = await fetch(`${import.meta.env.VITE_API_URL}/api/lists`, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
            listName: "rating",
            movieId,
            rating
        })
    })

    const data = await response.json()

    if (!response.ok) {
        throw new Error(data.message)
    }

    return data
}
