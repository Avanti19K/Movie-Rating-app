import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { NavLink, useNavigate, useParams } from 'react-router-dom'

const ShowMovie = () => {

    const { id } = useParams()
    const navigate = useNavigate()
    const [movie, setMovie] = useState(null)

    useEffect(() => {
        axios.get(`http://localhost:4000/movie/${id}`)
            .then(res => setMovie(res.data))
            .catch(err => console.log(err))
    }, [id])

    const handleDelete = () => {
        axios.delete(`http://localhost:4000/movie/${id}`)
            .then(() => navigate('/'))
            .catch(err => console.log(err))
    }

    if (!movie) {
        return <h3 className="text-center my-5">Loading...</h3>
    }

    return (
        <div className="container my-5">
            <div className="row justify-content-center">
                <div className="col-md-10 col-lg-8">

                    <div className="card shadow">
                        <img
                            src={movie.imageUrl}
                            alt={movie.movie_Name}
                            className="card-img-top"
                            style={{ height: '450px', objectFit: 'cover' }}
                        />

                        <div className="card-body">
                            <h5 className="card-title text-center fw-bold">
    {movie.movie_Name}
</h5>


                            <p><strong>Genre:</strong> {movie.Genre}</p>
                            <p><strong>Rating:</strong> {movie.rating}/10</p>
                            <p><strong>Cast:</strong> {movie.cast}</p>

                            <p className="mt-3">{movie.Description}</p>

                            <div className="mt-4">
                                <NavLink
                                    to="/"
                                    className="btn btn-secondary me-2"
                                >
                                    Back
                                </NavLink>

                                <NavLink
                                    to={`/movie/edit/${movie._id}`}
                                    className="btn btn-warning me-2"
                                >
                                    Edit
                                </NavLink>

                                <button
                                    className="btn btn-danger"
                                    onClick={handleDelete}
                                >
                                    Delete
                                </button>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    )
}

export default ShowMovie
