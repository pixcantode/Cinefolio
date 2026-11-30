
import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom"
import {
    Mail,
    Lock,
    Eye,
    EyeOff,
    Film,
    AlertCircle,
    Loader2,
    CheckCircle2,
    X
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

function Login() {
    const location = useLocation()
    const returnTo = location.state?.from || "/"
    const { login } = useAuth()
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState(false);

    const handleLogin = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            const response = await fetch(`${import.meta.env.VITE_API_URL}/api/login`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ email, password })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || data.message || "Login failed.");
            }

            if (!data.token) {
                throw new Error("Authentication token was not received.");
            }

            login(data.token)
            setSuccess(true);

        } catch (err) {
            setError(err.message || "Something went wrong. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#DCE3EA] flex items-center justify-center px-5 py-12 relative overflow-hidden">

            <div className="absolute w-96 h-96 bg-[#172A46]/5 rounded-full blur-3xl -top-32 -left-32" />
            <div className="absolute w-96 h-96 bg-[#172A46]/10 rounded-full blur-3xl -bottom-32 -right-32" />

            <div className="relative w-full max-w-md bg-white/80 backdrop-blur-xl rounded-3xl shadow-xl border border-white/70 p-8 sm:p-10">

                <Link to="/" className="flex items-center justify-center gap-2 mb-8">
                    <Film size={28} className="text-[#172A46]" />
                    <span className="font-title text-3xl text-[#172A46]">
                        Cinefolio
                    </span>
                </Link>

                <div className="text-center mb-8">
                    <h1 className="font-title text-4xl text-[#172A46] mb-2">
                        Welcome Back
                    </h1>

                    <p className="text-gray-500 text-sm">
                        Sign in to continue your movie journey.
                    </p>
                </div>

                {error && (
                    <div className="flex items-center gap-3 bg-red-50 border border-red-200 text-red-600 rounded-xl p-3 mb-5 text-sm">
                        <AlertCircle size={19} className="shrink-0" />
                        <p className="flex-1">{error}</p>

                        <button
                            type="button"
                            onClick={() => setError("")}
                        >
                            <X size={17} />
                        </button>
                    </div>
                )}

                <form onSubmit={handleLogin} className="space-y-5">

                    <div>
                        <label className="block text-sm font-semibold text-[#172A46] mb-2">
                            Email Address
                        </label>

                        <div className="relative">
                            <Mail
                                size={19}
                                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                            />

                            <input
                                type="email"
                                placeholder="you@example.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                className="w-full bg-[#F4F6F9] border border-gray-200 rounded-xl py-3.5 pl-12 pr-4 outline-none focus:border-[#172A46] focus:ring-2 focus:ring-[#172A46]/10 transition"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-semibold text-[#172A46] mb-2">
                            Password
                        </label>

                        <div className="relative">
                            <Lock
                                size={19}
                                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                            />

                            <input
                                type={showPassword ? "text" : "password"}
                                placeholder="Enter your password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                className="w-full bg-[#F4F6F9] border border-gray-200 rounded-xl py-3.5 pl-12 pr-12 outline-none focus:border-[#172A46] focus:ring-2 focus:ring-[#172A46]/10 transition"
                            />

                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#172A46]"
                            >
                                {showPassword ? (
                                    <EyeOff size={19} />
                                ) : (
                                    <Eye size={19} />
                                )}
                            </button>
                        </div>

                        <div className="flex justify-end mt-2">
                            <Link
                                to="/forgot-password"
                                className="text-sm text-[#172A46] font-semibold hover:underline"
                            >
                                Forgot Password?
                            </Link>
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-[#172A46] hover:bg-[#263F62] disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold py-3.5 rounded-xl shadow-md transition-all duration-200 hover:shadow-lg flex items-center justify-center gap-2"
                    >
                        {loading ? (
                            <>
                                <Loader2 size={19} className="animate-spin" />
                                Signing In...
                            </>
                        ) : (
                            "Sign In"
                        )}
                    </button>

                </form>

                <div className="text-center mt-7 text-sm text-gray-500">
                    Don't have an account?{" "}
                    <Link
                        to="/register"
                        className="text-[#172A46] font-bold hover:underline"
                    >
                        Create Account
                    </Link>
                </div>

                <p className="text-center text-xs text-gray-400 mt-8">
                    Your movie journey awaits.
                </p>

            </div>

            {success && (
                <div className="fixed inset-0 z-50 bg-[#101D30]/60 backdrop-blur-sm flex items-center justify-center px-5">
                    <div className="bg-white rounded-3xl p-8 max-w-sm w-full text-center shadow-2xl">

                        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-5">
                            <CheckCircle2 size={35} className="text-green-600" />
                        </div>

                        <h2 className="font-title text-3xl text-[#172A46] mb-2">
                            Welcome Back!
                        </h2>

                        <p className="text-gray-500 text-sm mb-7">
                            You've successfully signed in to Cinefolio.
                        </p>

                        <button
                            onClick={() => navigate(returnTo)}
                            className="w-full bg-[#172A46] hover:bg-[#263F62] text-white font-semibold py-3 rounded-xl transition"
                        >
                            Continue
                        </button>

                    </div>
                </div>
            )}

        </div>
    );
}

export default Login;
