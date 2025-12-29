const mongoose = require('mongoose');

const movieSchema = mongoose.Schema({
    movie_Name : String,
    imageUrl : String,
    rating : Number,
    cast : String,
    Genre : String,
    Description : String
})

const movieModel = mongoose.model('movies', movieSchema)

module.exports = movieModel;