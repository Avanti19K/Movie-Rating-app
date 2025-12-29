import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'

const EditMovie = () => {

    const { id } = useParams()
    const [movie, setMovie] = useState({})
    const navigate = useNavigate()

    useEffect(() => {
        axios.get(`http://localhost:4000/movie/${id}`)
            .then((res) => setMovie(res.data))
            .catch((err) => console.log(err))
    }, [id])

    const handleSubmit = (e) => {
        e.preventDefault()
        axios.put(`http://localhost:4000/movie/${id}`, movie)
            .then(() => navigate(`/movie/${id}`))
            .catch((err) => console.log(err))
    }

    return (
        <>
            <div className="container">
                <div className="row justify-content-center align-items-center g-2">
                    <div className="col my-5">
                        <div className="card">
                            <div className="card-body">

                                <h4 className="card-title text-center">Edit Movie</h4>

                                <form onSubmit={handleSubmit}>

                                   
                                    <div className="form-floating mb-3">
                                        <input
                                            type="text"
                                            className="form-control"
                                            value={movie.movie_Name || ''}
                                            onChange={(e) =>
                                                setMovie({ ...movie, movie_Name: e.target.value })
                                            }
                                        />
                                        <label>Movie Name</label>
                                    </div>

                                    <div className="form-floating mb-3">
                                        <input
                                            type="text"
                                            className="form-control"
                                            value={movie.Description || ''}
                                            onChange={(e) =>
                                                setMovie({ ...movie, Description: e.target.value })
                                            }
                                        />
                                        <label>Description</label>
                                    </div>

                                    
                                    <div className="form-floating mb-3">
                                        <input
                                            type="text"
                                            className="form-control"
                                            value={movie.imageUrl || ''}
                                            onChange={(e) =>
                                                setMovie({ ...movie, imageUrl: e.target.value })
                                            }
                                        />
                                        <label>Image URL</label>
                                    </div>

                                    <div className="form-floating mb-3">
                                        <input
                                            type="text"
                                            className="form-control"
                                            value={movie.cast || ''}
                                            onChange={(e) =>
                                                setMovie({ ...movie, cast: e.target.value })
                                            }
                                        />
                                        <label>Cast</label>
                                    </div>

                                  
                                    <div className="form-floating mb-3">
                                        <input
                                            type="text"
                                            className="form-control"
                                            value={movie.Genre || ''}
                                            onChange={(e) =>
                                                setMovie({ ...movie, Genre: e.target.value })
                                            }
                                        />
                                        <label>Genre</label>
                                    </div>

                                    
                                    <div className="form-floating mb-3">
                                        <input
                                            type="number"
                                            className="form-control"
                                            min="0"
                                            max="10"
                                            value={movie.rating || ''}
                                            onChange={(e) =>
                                                setMovie({ ...movie, rating: e.target.value })
                                            }
                                        />
                                        <label>Rating (0–10)</label>
                                    </div>

                                    <button type="submit" className="btn btn-dark">
                                        Edit Movie
                                    </button>

                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default EditMovie
