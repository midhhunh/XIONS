import React from 'react'
import "./Footer.css"

function Footer() {
    return (
        <div>
            <footer className="xions-footer" id="contact">

                <div className="footer-main">
                    <div className="container">
                        <div className="row g-5">

                            {/* Brand */}
                            <div className="col-lg-4 col-md-6">
                                <div className="footer-brand">
                                    <a href="#home" className="footer-logo">
                                        <span className="footer-logo-icon">
                                            <i className="bi bi-heart-pulse-fill"></i>
                                        </span>
                                        XIONS
                                    </a>

                                    <p>
                                        A vision of modern healthcare built around
                                        compassion, comfort and the well-being
                                        of every individual.
                                    </p>

                                    <div className="footer-socials">
                                        <a href="#facebook" aria-label="Facebook">
                                            <i className="bi bi-facebook"></i>
                                        </a>
                                        <a href="#instagram" aria-label="Instagram">
                                            <i className="bi bi-instagram"></i>
                                        </a>
                                        <a href="#linkedin" aria-label="LinkedIn">
                                            <i className="bi bi-linkedin"></i>
                                        </a>
                                        <a href="#youtube" aria-label="YouTube">
                                            <i className="bi bi-youtube"></i>
                                        </a>
                                    </div>
                                </div>
                            </div>

                            {/* Quick Links */}
                            <div className="col-lg-2 col-md-6">
                                <div className="footer-links">
                                    <h5>Quick Links</h5>

                                    <ul>
                                        <li><a href="#home">Home</a></li>
                                        <li><a href="#about">About Us</a></li>
                                        <li><a href="#departments">Departments</a></li>
                                        <li><a href="#doctors">Our Doctors</a></li>
                                        <li><a href="#highlights">Our Care</a></li>
                                    </ul>
                                </div>
                            </div>

                            {/* Departments */}
                            <div className="col-lg-3 col-md-6">
                                <div className="footer-links">
                                    <h5>Our Departments</h5>

                                    <ul>
                                        <li><a href="#departments">Cardiology</a></li>
                                        <li><a href="#departments">Neurology</a></li>
                                        <li><a href="#departments">Orthopedics</a></li>
                                        <li><a href="#departments">Pediatrics</a></li>
                                        <li><a href="#departments">General Medicine</a></li>
                                    </ul>
                                </div>
                            </div>

                            {/* Contact */}
                            <div className="col-lg-3 col-md-6">
                                <div className="footer-contact footer-links">
                                    <h5>Contact Us</h5>
                                    <ul>
                                        <li>
                                    <div className="footer-contact-item">
                                        <i className="bi bi-geo-alt-fill"></i>
                                        <p><a href="#contact">Hospital Address</a></p>
                                    </div>
                                    </li>

                                        <li>
                                    <div className="footer-contact-item">
                                        <i className="bi bi-telephone-fill"></i>
                                        <p><a href="#contact">Contact Number</a></p>
                                    </div>
                                    </li>

                                    <li>
                                    <div className="footer-contact-item">
                                        <i className="bi bi-envelope-fill"></i>
                                        <p><a href="#contact">Email Address</a></p>
                                    </div>
                                    </li>

                                    <li>
                                    <div className="footer-contact-item">
                                        <i className="bi bi-clock-fill"></i>
                                        <p><a href="#contact">Working Hours</a></p>
                                    </div>
                                    </li>
                                    </ul>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="footer-bottom">
                    <div className="container">
                        <div className="footer-bottom-content">

                            <p>
                                © {new Date().getFullYear()} XIONS.
                                All Rights Reserved.
                            </p>

                            <div className="footer-bottom-links">
                                <a href="#privacy">Privacy Policy</a>
                                <a href="#terms">Terms & Conditions</a>
                            </div>

                            <p className="footer-credit">
                                Designed with <i className="bi bi-heart-fill"></i> for better healthcare.
                            </p>

                        </div>
                    </div>
                </div>

            </footer>
        </div>
    )
}

export default Footer
