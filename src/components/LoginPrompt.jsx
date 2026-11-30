
import { Link, useLocation } from "react-router-dom"
import { X } from "lucide-react"
import { useAuth } from "../context/AuthContext"

function LoginPrompt() {
    const { showLoginPrompt, closeLoginPrompt } = useAuth()
    const location = useLocation()

    if (!showLoginPrompt) return null

    return (
        <div className="fixed inset-0 z-100 bg-black/60 flex items-center justify-center px-5">
            <div className="bg-white rounded-2xl p-8 max-w-md w-full text-center relative">
                <button
                    onClick={closeLoginPrompt}
                    className="absolute top-4 right-4 text-gray-500 hover:text-black cursor-pointer"
                >
                    <X size={22} />
                </button>

                <h2 className="text-2xl font-bold text-[#172A46] mb-3">
                    Login Required
                </h2>

                <p className="text-gray-600 mb-7">
                    Sign in to save movies to your personal collection.
                </p>

                <div className="flex flex-col gap-3">
                    <Link
                        to="/login"
                        state={{ from: location.pathname }}
                        onClick={closeLoginPrompt}
                        className="bg-[#172A46] hover:bg-[#263F62] text-white py-3 rounded-xl font-semibold transition"
                    >
                        Log In
                    </Link>

                    <Link
                        to="/register"
                        state={{ from: location.pathname }}
                        onClick={closeLoginPrompt}
                        className="border border-[#172A46] text-[#172A46] py-3 rounded-xl font-semibold hover:bg-gray-100 transition"
                    >
                        Create Account
                    </Link>
                </div>
            </div>
        </div>
    )
}

export default LoginPrompt
