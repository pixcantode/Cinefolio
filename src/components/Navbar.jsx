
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
        `px-4 py-2 rounded-lg transition-colors cursor-pointer ${
            location.pathname === path
                ? "bg-[#2d4668] text-white"
                : "text-[#DCE3EA] hover:bg-[#2d4668]"
        }`

    return (
        <nav className="flex justify-between items-center px-10 py-3 bg-[#172A46] shadow-[0_6px_15px_rgba(0,0,0,0.25)]">

            <Link
                to="/"
                className="flex items-center gap-1 cursor-pointer"
            >
                <img
                    src="/cinefolio-logo.png"
                    alt="Cinefolio logo"
                    className="w-16 h-16 scale-150 object-contain mt-1"
                />

                <span className="font-title text-white text-4xl font-bold tracking-wide">
                    Cinefolio
                </span>
            </Link>

            <div className="flex items-center gap-3">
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
                            className="flex items-center gap-2 w-full px-4 py-3 rounded-t-xl text-[#DCE3EA] hover:bg-[#2d4668] transition-colors cursor-pointer"
                        >
                            <UserRound size={18} />
                            Account
                            <ChevronDown
                                size={16}
                                className={`transition-transform ${accountOpen ? "rotate-180" : ""}`}
                            />
                        </button>

                        {accountOpen && (
                            <div className="absolute left-0 top-full w-full bg-[#172A46] rounded-b-xl overflow-hidden z-50">
                                <Link
                                    to="/library"
                                    onClick={() => setAccountOpen(false)}
                                    className="flex items-center gap-3 px-4 py-3 text-[#DCE3EA] hover:bg-[#2d4668] cursor-pointer"
                                >
                                    <Bookmark size={17} />
                                    My Library
                                </Link>

                                <div className="border-t border-[#344966]" />

                                <button
                                    onClick={handleLogout}
                                    className="flex items-center gap-3 w-full px-4 py-3 text-red-300 hover:bg-[#2d4668] cursor-pointer"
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
                            className="px-4 py-2 text-[#DCE3EA] hover:text-white transition-colors cursor-pointer"
                        >
                            Login
                        </Link>

                        <Link
                            to="/register"
                            className="px-5 py-2 rounded-lg bg-[#DCE3EA] text-[#172A46] font-semibold hover:bg-white transition-colors cursor-pointer"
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
