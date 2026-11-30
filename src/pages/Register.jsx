import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import {
    User,
    Mail,
    Lock,
    Eye,
    EyeOff,
    Film,
    CheckCircle2,
    AlertCircle,
    Loader2,
    X
} from "lucide-react";


function Register() {
    const navigate = useNavigate();

    const location = useLocation()
    const returnTo = location.state?.from || "/"

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState(false);

    const handleRegister = async (e) => {
        e.preventDefault();
        setError("");

        if (password !== confirmPassword) {
            setError("Passwords do not match.");
            return;
        }

        if (password.length < 6) {
            setError("Password must be at least 6 characters.");
            return;
        }

        setLoading(true);

        try {
            const response = await fetch(
                `${import.meta.env.VITE_API_URL}/api/register`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        name,
                        email,
                        password
                    })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.error || data.message || "Registration failed."
                );
            }

            setSuccess(true);

        } catch (err) {
            setError(
                err.message || "Something went wrong. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#DCE3EA] flex items-center justify-center px-5 py-12 relative overflow-hidden">

            {/* Background decoration */}
            <div className="absolute w-96 h-96 bg-[#172A46]/5 rounded-full blur-3xl -top-32 -left-32" />
            <div className="absolute w-96 h-96 bg-[#172A46]/10 rounded-full blur-3xl -bottom-32 -right-32" />

            {/* Main card */}
            <div className="relative w-full max-w-md bg-white/80 backdrop-blur-xl rounded-3xl shadow-xl border border-white/70 p-8 sm:p-10">

                {/* Logo */}
                <Link
                    to="/"
                    className="flex items-center justify-center gap-2 mb-8"
                >
                    <Film size={28} className="text-[#172A46]" />
                    <span className="font-title text-3xl text-[#172A46]">
                        Cinefolio
                    </span>
                </Link>

                {/* Heading */}
                <div className="text-center mb-8">
                    <h1 className="font-title text-4xl text-[#172A46] mb-2">
                        Create Account
                    </h1>

                    <p className="text-gray-500 text-sm">
                        Join Cinefolio and keep track of your movie journey.
                    </p>
                </div>

                {/* Error notification */}
                {error && (
                    <div className="flex items-center gap-3 bg-red-50 border border-red-200 text-red-600 rounded-xl p-3 mb-5 text-sm animate-pulse">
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

                {/* Registration form */}
                <form onSubmit={handleRegister} className="space-y-5">

                    {/* Name */}
                    <div>
                        <label className="block text-sm font-semibold text-[#172A46] mb-2">
                            Full Name
                        </label>

                        <div className="relative">
                            <User
                                size={19}
                                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                            />

                            <input
                                type="text"
                                placeholder="Your name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                required
                                className="w-full bg-[#F4F6F9] border border-gray-200 rounded-xl py-3.5 pl-12 pr-4 outline-none focus:border-[#172A46] focus:ring-2 focus:ring-[#172A46]/10 transition"
                            />
                        </div>
                    </div>

                    {/* Email */}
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

                    {/* Password */}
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
                                placeholder="At least 6 characters"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                minLength={6}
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
                    </div>

                    {/* Confirm Password */}
                    <div>
                        <label className="block text-sm font-semibold text-[#172A46] mb-2">
                            Confirm Password
                        </label>

                        <div className="relative">
                            <Lock
                                size={19}
                                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                            />

                            <input
                                type={showConfirm ? "text" : "password"}
                                placeholder="Re-enter your password"
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                required
                                className="w-full bg-[#F4F6F9] border border-gray-200 rounded-xl py-3.5 pl-12 pr-12 outline-none focus:border-[#172A46] focus:ring-2 focus:ring-[#172A46]/10 transition"
                            />

                            <button
                                type="button"
                                onClick={() => setShowConfirm(!showConfirm)}
                                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#172A46]"
                            >
                                {showConfirm ? (
                                    <EyeOff size={19} />
                                ) : (
                                    <Eye size={19} />
                                )}
                            </button>
                        </div>
                    </div>

                    {/* Submit */}
                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-[#172A46] hover:bg-[#263F62] disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold py-3.5 rounded-xl shadow-md transition-all duration-200 hover:shadow-lg flex items-center justify-center gap-2"
                    >
                        {loading ? (
                            <>
                                <Loader2 size={19} className="animate-spin" />
                                Creating Account...
                            </>
                        ) : (
                            "Create Account"
                        )}
                    </button>

                </form>

                {/* Login link */}
                <div className="text-center mt-7 text-sm text-gray-500">
                    Already have an account?{" "}
                    <Link
                        to="/login"
                        className="text-[#172A46] font-bold hover:underline"
                    >
                        Sign In
                    </Link>
                </div>

                <p className="text-center text-xs text-gray-400 mt-8">
                    Your movie journey starts here.
                </p>
            </div>

            {/* Success popup */}
            {success && (
                <div className="fixed inset-0 z-50 bg-[#101D30]/60 backdrop-blur-sm flex items-center justify-center px-5">

                    <div className="bg-white rounded-3xl p-8 max-w-sm w-full text-center shadow-2xl animate-[fadeIn_0.2s_ease-out]">

                        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-5">
                            <CheckCircle2
                                size={35}
                                className="text-green-600"
                            />
                        </div>

                        <h2 className="font-title text-3xl text-[#172A46] mb-2">
                            Welcome to Cinefolio!
                        </h2>

                        <p className="text-gray-500 text-sm mb-7">
                            Your account has been created successfully.
                            You're ready to start your movie journey.
                        </p>

                        <button
                            onClick={() => navigate("/login", { state: { from: returnTo } })}
                            className="w-full bg-[#172A46] hover:bg-[#263F62] text-white font-semibold py-3 rounded-xl transition"
                        >
                            Continue to Login
                        </button>

                    </div>
                </div>
            )}

        </div>
    );
}

export default Register;
