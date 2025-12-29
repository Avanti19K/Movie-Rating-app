import React from 'react'
import { NavLink } from 'react-router-dom'

const Navbar = () => {
    return (
        <>
            <nav className="navbar navbar-expand-lg navbar-dark bg-dark fixed-top shadow">
                <div className="container">

                    
                    <NavLink className="navbar-brand d-flex align-items-center" to="/">
                        <img
                            src="https://th.bing.com/th/id/OIP.VmUmUMSq4eeRlLm3rmeReAHaE8?w=50&h=50&c=7&r=0&o=7&dpr=2&pid=1.7&rm=3"
                            alt="logo"
                            width="40"
                            height="40"
                            className="me-2 rounded"
                        />
                        <span className="fw-bold">MovieHub</span>
                    </NavLink>

                   
                    <button
                        className="navbar-toggler"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#navbarNav"
                    >
                        <span className="navbar-toggler-icon"></span>
                    </button>

                   
                    <div className="collapse navbar-collapse" id="navbarNav">
                        <ul className="navbar-nav ms-auto">

                            <li className="nav-item">
                                <NavLink
                                    to="/"
                                    className={({ isActive }) =>
                                        isActive ? "nav-link active fw-semibold" : "nav-link"
                                    }
                                >
                                    Home
                                </NavLink>
                            </li>

                            <li className="nav-item">
                                <NavLink
                                    to="/add"
                                    className={({ isActive }) =>
                                        isActive ? "nav-link active fw-semibold" : "nav-link"
                                    }
                                >
                                    Add Movie
                                </NavLink>
                            </li>

                        </ul>
                    </div>
                </div>
            </nav>

            
            <div style={{ marginTop: '80px' }}></div>
        </>
    )
}

export default Navbar
