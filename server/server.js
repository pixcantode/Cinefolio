const dns = require("dns")
dns.setServers(["8.8.8.8"])

require("dotenv").config()

const mongoose = require("mongoose")
const express = require("express")
const cors = require("cors")
const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")
const { Resend } = require("resend")
const crypto = require("crypto")

const Review = require("./models/Review")(mongoose)
const User = require("./models/User")(mongoose)

const app = express()
app.use(cors())
app.use(express.json())

const resend = new Resend(process.env.RESEND_API_KEY)

const PORT = 5000

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected!"))
  .catch((err) => console.log(err))



const verifyToken = (req, res, next) => {
    const authHeader = req.headers.authorization

    if (!authHeader) {
        return res.status(401).json({
            message: "No token provided"
        })
    }

    const token = authHeader.split(" ")[1]

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET)

        req.user = decoded

        next()

    } catch (err) {
        return res.status(401).json({
            message: "Invalid or expired token"
        })
    }
}



app.get("/api/profile", verifyToken, async (req, res) => {
    try {
        const user = await User.findById(req.user.userId).select("-password")

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            })
        }

        res.json({
            message: "Profile fetched!",
            user
        })

    } catch (err) {
        res.status(500).json({
            message: "Failed to fetch profile",
            error: err.message
        })
    }
})



app.get("/", (req, res) => {
    res.send("Cinefolio backend is running!")
})

app.get("/api/test", (req, res) => {
    res.json({
        message: "Hello from Cinefolio!",
        success: true
    })
})

app.get("/api/check", (req, res) => {
    res.send("Updated server is running")
})

app.get("/api/db-test", async (req, res) => {
    try {
        const result = await mongoose.connection.db.admin().ping()
        res.json(result)
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
})



app.post("/api/reviews", verifyToken, async (req, res) => {
    try {
        const newReview = await Review.findOneAndUpdate(
            {
                movieId: req.body.movieId,
                user: req.user.userId
            },
            {
                ...req.body,
                user: req.user.userId
            },
            {
                new: true,
                upsert: true,
                runValidators: true
            }
        )

        res.status(201).json({
            message: "Review saved!",
            review: newReview
        })

    } catch (err) {
        res.status(500).json({
            message: "Failed to save review",
            error: err.message
        })
    }
})



app.get("/api/reviews", async (req, res) => {
    try {
        const reviews = await Review.find()

        res.json(reviews)

    } catch (err) {
        res.status(500).json({
            message: "Failed to fetch reviews",
            error: err.message
        })
    }
})



app.get("/api/reviews/:movieId", async (req, res) => {
    try {
        const reviews = await Review.find({
            movieId: req.params.movieId
        })

        res.json(reviews)

    } catch (err) {
        res.status(500).json({
            message: "Failed to fetch movie reviews",
            error: err.message
        })
    }
})



app.delete("/api/reviews/:movieId", verifyToken, async (req, res) => {
    try {
        const deletedReview = await Review.findOneAndDelete({
            movieId: req.params.movieId,
            user: req.user.userId
        })

        if (!deletedReview) {
            return res.status(404).json({
                message: "Review not found"
            })
        }

        res.json({
            message: "Review deleted!",
            review: deletedReview
        })

    } catch (err) {
        res.status(500).json({
            message: "Failed to delete review",
            error: err.message
        })
    }
})



app.patch("/api/reviews/:movieId", verifyToken, async (req, res) => {
    try {
        const updatedReview = await Review.findOneAndUpdate(
            {
                movieId: req.params.movieId,
                user: req.user.userId
            },
            {
                $set: {
                    rating: req.body.rating,
                    review: req.body.review
                }
            },
            {
                new: true,
                runValidators: true
            }
        )

        if (!updatedReview) {
            return res.status(404).json({
                message: "Review not found"
            })
        }

        res.json({
            message: "Review updated!",
            review: updatedReview
        })

    } catch (err) {
        res.status(500).json({
            message: "Failed to update review",
            error: err.message
        })
    }
})



app.post("/api/register", async (req, res) => {
    try {
        const hashedPassword = await bcrypt.hash(req.body.password, 10)

        const newUser = await User.create({
            ...req.body,
            password: hashedPassword
        })

        const { password, ...userWithoutPassword } = newUser.toObject()

        res.status(201).json({
            message: "User registered!",
            user: userWithoutPassword
        })

    } catch (err) {
        res.status(500).json({
            message: "Registration failed",
            error: err.message
        })
    }
})


app.post("/api/login", async (req, res) => {
    try {
        const user = await User.findOne({
            email: req.body.email
        })

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            })
        }

        const isPasswordCorrect = await bcrypt.compare(
            req.body.password,
            user.password
        )

        if (!isPasswordCorrect) {
            return res.status(401).json({
                message: "Incorrect password"
            })
        }

        const token = jwt.sign(
            { userId: user._id },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        )

        res.json({
            message: "Login successful!",
            token
        })

    } catch (err) {
        res.status(500).json({
            message: "Login failed",
            error: err.message
        })
    }
})

app.post("/api/forgot-password", async (req, res) => {
    try {
        const user = await User.findOne({ email: req.body.email })

        if (user) {
            const resetToken = crypto.randomBytes(32).toString("hex")
            const hashedToken = crypto.createHash("sha256").update(resetToken).digest("hex")

            user.resetPasswordToken = hashedToken
            user.resetPasswordExpires = Date.now() + 15 * 60 * 1000

            await user.save()

            const resetLink = `${process.env.FRONTEND_URL}/reset-password/${resetToken}`

            await resend.emails.send({
                from: "Cinefolio <onboarding@resend.dev>",
                to: user.email,
                subject: "Reset your Cinefolio password",
                html: `<p>Click the link below to reset your password. This link expires in 15 minutes.</p><a href="${resetLink}">Reset Password</a>`
            })
        }

        res.json({ message: "If an account exists with that email, a reset link has been sent." })
    } catch (err) {
        console.log(err)
        res.status(500).json({ message: "Something went wrong. Please try again." })
    }
})

app.post("/api/reset-password/:token", async (req, res) => {
    try {
        const hashedToken = crypto.createHash("sha256").update(req.params.token).digest("hex")

        const user = await User.findOne({
            resetPasswordToken: hashedToken,
            resetPasswordExpires: { $gt: Date.now() }
        })

        if (!user) {
            return res.status(400).json({ message: "Invalid or expired reset link." })
        }

        if (!req.body.password || req.body.password.length < 6) {
            return res.status(400).json({ message: "Password must be at least 6 characters." })
        }

        user.password = await bcrypt.hash(req.body.password, 10)
        user.resetPasswordToken = null
        user.resetPasswordExpires = null

        await user.save()

        res.json({ message: "Password reset successful!" })
    } catch (err) {
        res.status(500).json({ message: "Password reset failed." })
    }
})

app.get("/api/lists", verifyToken, async (req, res) => {
    try {
        const user = await User.findById(req.user.userId)
            .select("favourites watchlist watched ratings")

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            })
        }

        res.json({
            favourites: user.favourites,
            watchlist: user.watchlist,
            watched: user.watched,
            ratings: user.ratings
        })

    } catch (err) {
        res.status(500).json({
            message: "Failed to fetch movie lists",
            error: err.message
        })
    }
})



app.patch("/api/lists", verifyToken, async (req, res) => {
    try {
        const { listName, movieId, action, rating } = req.body

        const id = Number(movieId)

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({
                message: "Invalid movie ID"
            })
        }

        if (listName === "rating") {
            if (rating !== null && (
                typeof rating !== "number" ||
                !Number.isFinite(rating) ||
                rating < 1 ||
                rating > 5
            )) {
                return res.status(400).json({
                    message: "Invalid rating"
                })
            }

            const update = rating === null
                ? { $unset: { [`ratings.${id}`]: 1 } }
                : { $set: { [`ratings.${id}`]: rating } }

            const user = await User.findByIdAndUpdate(
                req.user.userId,
                update,
                { new: true }
            ).select("ratings")

            if (!user) {
                return res.status(404).json({
                    message: "User not found"
                })
            }

            return res.json({
                message: "Rating updated!",
                ratings: user.ratings
            })
        }

        const allowedLists = ["favourites", "watchlist", "watched"]

        if (!allowedLists.includes(listName)) {
            return res.status(400).json({
                message: "Invalid list name"
            })
        }

        if (!["add", "remove"].includes(action)) {
            return res.status(400).json({
                message: "Invalid action"
            })
        }

        const update = action === "add"
            ? { $addToSet: { [listName]: id } }
            : { $pull: { [listName]: id } }

        const user = await User.findByIdAndUpdate(
            req.user.userId,
            update,
            { new: true }
        ).select("favourites watchlist watched")

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            })
        }

        res.json({
            message: "Movie list updated!",
            lists: {
                favourites: user.favourites,
                watchlist: user.watchlist,
                watched: user.watched
            }
        })

    } catch (err) {
        res.status(500).json({
            message: "Failed to update movie list",
            error: err.message
        })
    }
})



app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
})
