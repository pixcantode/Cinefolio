module.exports = (mongoose) => {
    const userSchema = new mongoose.Schema({
        name: {
            type: String,
            required: true
        },
        email: {
            type: String,
            required: true,
            unique: true
        },
        password: {
            type: String,
            required: true
        },
        resetPasswordToken: {
            type: String,
            default: null
        },
        resetPasswordExpires: {
            type: Date,
            default: null
        },
        favourites: {
            type: [Number],
            default: []
        },
        watchlist: {
            type: [Number],
            default: []
        },
        watched: {
            type: [Number],
            default: []
        },
        ratings: {
            type: Map,
            of: Number,
            default: {}
        }
    })

    return mongoose.model("User", userSchema)
}
