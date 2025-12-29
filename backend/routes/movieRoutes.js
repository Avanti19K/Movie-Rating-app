const express = require('express')
const {
    addMovie,
    showMovies,
    updateMovie,
    showMovie,
    delMovie
} = require('../controller/movieController')

const routes = express.Router()

routes.post('/add', addMovie)        // POST /movie/add
routes.get('/', showMovies)          // GET  /movie
routes.get('/:id', showMovie)        // GET  /movie/:id  ✅ FIX
routes.put('/:id', updateMovie)      // PUT  /movie/:id
routes.delete('/:id', delMovie)      // DELETE /movie/:id

module.exports = routes
