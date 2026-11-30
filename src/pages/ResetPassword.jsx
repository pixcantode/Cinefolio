
import { useState } from "react"
import { useParams, useNavigate, Link } from "react-router-dom"

function ResetPassword() {
    const { token } = useParams()
    const navigate = useNavigate()

    const [password, setPassword] = useState("")
    const [confirmPassword, setConfirmPassword] = useState("")
    const [message, setMessage] = useState("")
    const [loading, setLoading] = useState(false)

    const handleSubmit = async (e) => {
        e.preventDefault()
        setMessage("")

        if (password !== confirmPassword) {
            setMessage("Passwords do not match.")
            return
        }

        setLoading(true)

        try {
            const response = await fetch(`${import.meta.env.VITE_API_URL}/api/reset-password/${token}`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ password })
            })

            const data = await response.json()

            if (!response.ok) {
                throw new Error(data.message)
            }

            setMessage("Password reset successful!")

            setTimeout(() => navigate("/login"), 2000)

        } catch (err) {
            setMessage(err.message || "Something went wrong.")
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="min-h-screen bg-[#DCE3EA] flex items-center justify-center px-4">
            <form onSubmit={handleSubmit} className="bg-white p-8 rounded-xl w-full max-w-md shadow-lg">
                <h1 className="text-2xl font-bold text-[#172A46] mb-2">
                    Reset Password
                </h1>

                <p className="text-gray-600 mb-6">
                    Enter your new password below.
                </p>

                <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="New password"
                    required
                    minLength={6}
                    className="w-full border border-gray-300 rounded-lg p-3 mb-4"
                />

                <input
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Confirm new password"
                    required
                    minLength={6}
                    className="w-full border border-gray-300 rounded-lg p-3 mb-4"
                />

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-[#172A46] text-white p-3 rounded-lg disabled:opacity-50"
                >
                    {loading ? "Updating..." : "Update Password"}
                </button>

                {message && (
                    <p className="mt-4 text-center text-sm">{message}</p>
                )}

                <Link to="/login" className="block text-center text-sm text-[#172A46] mt-5 hover:underline">
                    Back to Login
                </Link>
            </form>
        </div>
    )
}

export default ResetPassword
