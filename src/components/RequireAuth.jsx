
import { Link, useLocation } from "react-router-dom"
import { useAuth } from "../context/AuthContext"

function RequireAuth({ children }) {
    const { isLoggedIn } = useAuth()
    const location = useLocation()

    if (isLoggedIn) {
        return children
    }

    return (
        <div className="min-h-screen bg-[#DCE3EA] flex items-center justify-center px-5">
            <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full text-center">
                <h1 className="text-2xl font-bold text-[#172A46] mb-3">
                    Login Required
                </h1>

                <p className="text-gray-600 mb-7">
                    Sign in to access your personal movie collection.
                </p>

                <div className="flex flex-col gap-3">
                    <Link
                        to="/login"
                        state={{ from: location.pathname }}
                        className="bg-[#172A46] hover:bg-[#263F62] text-white py-3 rounded-xl font-semibold transition"
                    >
                        Log In
                    </Link>

                    <Link
                        to="/register"
                        state={{ from: location.pathname }}
                        className="border border-[#172A46] text-[#172A46] py-3 rounded-xl font-semibold hover:bg-gray-100 transition"
                    >
                        Create Account
                    </Link>

                    <Link to="/" className="text-gray-500 text-sm mt-2 hover:text-[#172A46]">
                        Back to Home
                    </Link>
                </div>
            </div>
        </div>
    )
}

export default RequireAuth
