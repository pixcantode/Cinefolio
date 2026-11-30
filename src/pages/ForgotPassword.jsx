import { useState } from "react"

function ForgotPassword() {
    const [email, setEmail] = useState("")
    const [message, setMessage] = useState("")
    const [loading, setLoading] = useState(false)

    const handleSubmit = async (e) => {
        e.preventDefault()
        setLoading(true)
        setMessage("")

        try {
            const response = await fetch(`${import.meta.env.VITE_API_URL}/api/forgot-password`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ email })
            })

            const data = await response.json()
            setMessage(data.message)
        } catch (err) {
            setMessage("Something went wrong. Please try again.")
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="min-h-screen flex justify-center items-center bg-[#DCE3EA] px-4">
            <form onSubmit={handleSubmit} className="bg-white p-8 rounded-xl w-full max-w-md shadow-lg">
                <h1 className="text-2xl font-bold mb-2">Forgot Password?</h1>
                <p className="text-gray-600 mb-6">Enter your email and we'll send you a password reset link.</p>

                <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email address"
                    required
                    className="w-full border border-gray-300 rounded-lg p-3 mb-4"
                />

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-[#172A46] text-white p-3 rounded-lg disabled:opacity-50"
                >
                    {loading ? "Sending..." : "Send Reset Link"}
                </button>

                {message && <p className="mt-4 text-center text-sm">{message}</p>}
            </form>
        </div>
    )
}

export default ForgotPassword
