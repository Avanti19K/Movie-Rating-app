const movieModel = require('../models/movieModel');

exports.addMovie = async (req, res) => {
    const new_movie = new movieModel(req.body)
    const result = await new_movie.save()
    res.status(200).json(result)
}




exports.showMovies= async (req, res) => {
    const movies = await movieModel.find()
    if (movies != null) {
        res.status(200).json(movies)
    } else {
        res.status(404).json({ 'message': 'No movies' })
    }
}




exports.showMovie = async (req, res) => {
    const movie = await movieModel.findById(req.params.id)
    if (movie != null) {
        res.status(200).json(movie)
    } else {
        res.status(204).json({ message: 'no record found' })
    }
}

exports.updateMovie = async (req, res) => {
   const movie = await movieModel.findByIdAndUpdate(req.params.id,req.body)
   res.status(200).json({message : 'Movie updated successfully...'})
}




exports.delMovie = async (req, res) => {
    const movie = await movieModel.findByIdAndDelete(req.params.id)
    if (movie != null) {
        res.status(200).json({ message: 'Movies deleted successfully...' })
    } else {
        res.status(404).json({ message: 'Movies not found...' })
    }
}