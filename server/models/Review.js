module.exports = (mongoose) => {
  const reviewSchema = new mongoose.Schema({
    movieId: {
      type: String,
      required: true
    },
    movie: {
      type: String,
      required: true
    },
    rating: {
      type: Number,
      required: true,
      min: 0,
      max: 10
    },
    review: {
      type: String,
      required: true
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    }
  })

  return mongoose.model("Review", reviewSchema)
}