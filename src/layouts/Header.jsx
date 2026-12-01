import React from 'react'
import { Link } from 'react-router-dom';
function Header() {
    return (
        <div>
            <nav className="navbar navbar-expand-xl xions-navbar shadow-sm sticky-top">
                <div className="container">

                    {/* Brand */}
                    <a className="navbar-brand fw-bold fs-3" href="#home">
                        <span className="brand-x">X</span>IONS
                        <small className="brand-tagline d-block">
                            HEALTHCARE & WELLNESS
                        </small>
                    </a>

                    {/* Mobile Toggle */}
                    <button
                        className="navbar-toggler custom-toggler"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#navbarMenu"
                        aria-controls="navbarMenu"
                        aria-expanded="false"
                        aria-label="Toggle navigation"
                    >
                        <span className="navbar-toggler-icon"></span>
                    </button>
                    {/* Navigation */}
                    <div className="collapse navbar-collapse" id="navbarMenu">

                        <ul className="navbar-nav mx-auto mb-2 mb-lg-0">
                            
                            <li className="nav-item">
                                <a className="nav-link active" href="#home" >Home</a>
                            </li>

                            <li className="nav-item">
                                <a className="nav-link" href="#about" >About Us</a>
                            </li>

                            <li className="nav-item">
                                <a className="nav-link" href="#departments" >Departments</a>
                            </li>

                            <li className="nav-item">
                                <a className="nav-link" href="#doctors" >Our Doctors</a>
                            </li>

                            <li className="nav-item">
                                <a className="nav-link" href="#contact">Contact</a>
                            </li>

                        </ul>

                        {/* Buttons */}
                        <div className="d-flex gap-2 align-items-center">

                            <a href="/login" className="btn login-btn">
                                Login
                            </a>


                            {/* <a href="/register" className="btn register-btn">
                                Register
                            </a> */}

                            {/* Register Dropdown */}
                            <div className="dropdown">
                                <button
                                    className="btn register-btn dropdown-toggle"
                                    type="button"
                                    data-bs-toggle="dropdown"
                                    aria-expanded="false"
                                >
                                    Register
                                </button>

                                <ul className="dropdown-menu dropdown-menu-end xions-register-menu">

                                    <li>
                                        <Link className="dropdown-item" to="/doctor-register">
                                            <i className="bi bi-heart-pulse me-2"></i>
                                            Doctor Registration
                                        </Link>
                                    </li>

                                    <li>
                                        <Link className="dropdown-item" to="patient-register">
                                            <i className="bi bi-person-plus me-2"></i>
                                            Patient Registration
                                        </Link>
                                    </li>

                                    <li>
                                        <Link className="dropdown-item" to="staff-register">
                                            <i className="bi bi-people me-2"></i>
                                            Staff Registration
                                        </Link>
                                    </li>

                                    <li>
                                        <Link className="dropdown-item" to="hospital-register">
                                            <i className="bi bi-hospital me-2"></i>
                                            Hospital Registration
                                        </Link>
                                    </li>

                                </ul>
                            </div>


                        </div>

                    </div>
                </div>
            </nav>
        </div>
    )
}

export default Header
