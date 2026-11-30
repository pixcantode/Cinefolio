import { useState } from "react"
import { Link, useLocation, useNavigate } from "react-router-dom"
import { ChevronDown, UserRound, Bookmark, LogOut } from "lucide-react"
import { useAuth } from "../context/AuthContext"

function Navbar() {
    const location = useLocation()
    const navigate = useNavigate()
    const { isLoggedIn, logout } = useAuth()
    const [accountOpen, setAccountOpen] = useState(false)

    const handleLogout = () => {
        logout()
        setAccountOpen(false)
        navigate("/")
    }

    const linkStyle = (path) =>
        `px-2 sm:px-4 py-2 rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
            location.pathname === path
                ? "bg-[#2d4668] text-white"
                : "text-[#DCE3EA] hover:bg-[#2d4668]"
        }`

    return (
        <nav className="flex justify-between items-center px-2 sm:px-5 lg:px-10 py-3 bg-[#172A46] shadow-[0_6px_15px_rgba(0,0,0,0.25)] w-full min-w-0">

            <Link
                to="/"
                className="flex items-center gap-0 sm:gap-1 cursor-pointer shrink-0"
            >
                <img
                    src="/cinefolio-logo.png"
                    alt="Cinefolio logo"
                    className="w-9 h-9 sm:w-12 sm:h-12 lg:w-16 lg:h-16 scale-125 lg:scale-150 object-contain mt-1"
                />

                <span className="font-title text-white text-xl sm:text-2xl lg:text-4xl font-bold tracking-wide">
                    Cinefolio
                </span>
            </Link>

            <div className="flex items-center gap-1 sm:gap-3 min-w-0">
                <Link to="/" className={linkStyle("/")}>
                    Home
                </Link>

                <Link to="/favourites" className={linkStyle("/favourites")}>
                    Favourites
                </Link>

                {isLoggedIn ? (
                    <div className="relative">
                        <button
                            onClick={() => setAccountOpen(!accountOpen)}
                            className="flex items-center gap-1 sm:gap-2 px-2 sm:px-4 py-3 rounded-t-xl text-[#DCE3EA] hover:bg-[#2d4668] transition-colors cursor-pointer whitespace-nowrap"
                        >
                            <UserRound size={18} />
                            Account
                            <ChevronDown
                                size={16}
                                className={`transition-transform ${accountOpen ? "rotate-180" : ""}`}
                            />
                        </button>

                        {accountOpen && (
                            <div className="absolute right-0 top-full w-40 sm:w-full bg-[#172A46] rounded-b-xl overflow-hidden z-50">
                                <Link
                                    to="/library"
                                    onClick={() => setAccountOpen(false)}
                                    className="flex items-center gap-2 px-3 py-3 text-[#DCE3EA] hover:bg-[#2d4668] cursor-pointer whitespace-nowrap"
                                >
                                    <Bookmark size={17} />
                                    My Library
                                </Link>

                                <div className="border-t border-[#344966]" />

                                <button
                                    onClick={handleLogout}
                                    className="flex items-center gap-2 w-full px-3 py-3 text-red-300 hover:bg-[#2d4668] cursor-pointer"
                                >
                                    <LogOut size={17} />
                                    Logout
                                </button>
                            </div>
                        )}
                    </div>
                ) : (
                    <>
                        <Link
                            to="/login"
                            className="px-2 sm:px-4 py-2 text-[#DCE3EA] hover:text-white transition-colors cursor-pointer whitespace-nowrap"
                        >
                            Login
                        </Link>

                        <Link
                            to="/register"
                            className="px-2 sm:px-5 py-2 rounded-lg bg-[#DCE3EA] text-[#172A46] font-semibold hover:bg-white transition-colors cursor-pointer whitespace-nowrap"
                        >
                            Register
                        </Link>
                    </>
                )}
            </div>
        </nav>
    )
}

export default Navbar
