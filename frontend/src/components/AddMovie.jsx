import React, { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const AddMovie = () => {

    const [movie, setMovie] = useState({
        movie_Name: '',
        imageUrl: '',
        rating: '',
        cast: '',
        Genre: '',
        Description: ''
    })

    const navigate = useNavigate()

    const handleSubmit = (e) => {
        e.preventDefault()
        axios.post('http://localhost:4000/movie/add', movie)
            .then(() => navigate('/'))
            .catch(err => console.log(err))
    }

    return (
        <>
            <div className="container">
                <div className="row justify-content-center align-items-center g-2">
                    
                    
                    <div className="col">

                        <div className="card my-5">
                            <div className="card-body">

                                <h4 className="card-title text-center">
                                    Add Movie
                                </h4>

                                <form onSubmit={handleSubmit}>

                                 
                                    <div className="form-floating mb-3">
                                        <input
                                            type="text"
                                            className="form-control"
                                            placeholder=""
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
                                            placeholder=""
                                            onChange={(e) =>
                                                setMovie({ ...movie, imageUrl: e.target.value })
                                            }
                                        />
                                        <label>Image URL</label>
                                    </div>

                                
                                    <div className="form-floating mb-3">
                                        <input
                                            type="number"
                                            className="form-control"
                                            placeholder=""
                                            min="0"
                                            max="10"
                                            onChange={(e) =>
                                                setMovie({ ...movie, rating: e.target.value })
                                            }
                                        />
                                        <label>Rating (0–10)</label>
                                    </div>

                                   
                                    <div className="form-floating mb-3">
                                        <input
                                            type="text"
                                            className="form-control"
                                            placeholder=""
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
                                            placeholder=""
                                            onChange={(e) =>
                                                setMovie({ ...movie, Genre: e.target.value })
                                            }
                                        />
                                        <label>Genre</label>
                                    </div>

                                  
                                    <div className="form-floating mb-3">
                                        <textarea
                                            className="form-control"
                                            placeholder=""
                                            style={{ height: '120px' }}
                                            onChange={(e) =>
                                                setMovie({ ...movie, Description: e.target.value })
                                            }
                                        />
                                        <label>Description</label>
                                    </div>

                                    <button
                                        type="submit"
                                        className="btn btn-primary"
                                    >
                                        Add Movie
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

export default AddMovie
