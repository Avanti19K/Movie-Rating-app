import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom'

const Home = () => {

    const [movies, setMovies] = useState([])

    useEffect(() => {
        axios.get('http://localhost:4000/movie')
            .then(res => setMovies(res.data))
            .catch(err => console.log(err))
    }, [])

    return (
        <div className="container-fluid my-5">

            <div
                className="d-flex flex-wrap justify-content-center gap-4"
            >
                {movies.map(movie => (
                    <div
                        key={movie._id}
                        style={{
                            width: '320px'
                        }}
                    >
                        <div className="card h-100 shadow-sm">

                            <img
                                src={movie.imageUrl}
                                alt={movie.movie_Name}
                                className="card-img-top"
                                style={{
                                    height: '280px',
                                    objectFit: 'cover'
                                }}
                            />

                            <div className="card-body d-flex flex-column">

                                <h5 className="card-title">
                                    {movie.movie_Name}
                                </h5>

                                <p className="mb-1">
                                    <strong>Genre:</strong> {movie.Genre}
                                </p>

                                <p className="mb-2">
                                    <strong>Rating:</strong>  {movie.rating}/10
                                </p>

                                <p className="card-text text-truncate">
                                    {movie.Description}
                                </p>

                                <NavLink
                                    to={`/movie/${movie._id}`}
                                    className="btn btn-dark mt-auto"
                                >
                                    View Details
                                </NavLink>

                            </div>
                        </div>
                    </div>
                ))}
            </div>

        </div>
    )
}

export default Home
