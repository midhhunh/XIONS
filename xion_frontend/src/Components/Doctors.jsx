import React, { useState } from 'react'
import "./Doctors.css"

function Doctors() {
    return (
        <div>
            <section className="xions-doctors" id="doctors">

                {/* Background Effects */}
                <div className="doctor-glow doctor-glow-one"></div>
                <div className="doctor-glow doctor-glow-two"></div>
                <div className="doctor-grid-pattern"></div>

                <div className="container position-relative">

                    {/* Heading */}
                    <div className="doctor-heading text-center">

                        <span className="doctor-subtitle">
                            <span className="subtitle-line"></span>
                            MEET OUR MEDICAL EXPERTS
                            <span className="subtitle-line"></span>
                        </span>

                        <h2>
                            Exceptional Doctors.
                            <br />
                            <span>Extraordinary Care.</span>
                        </h2>

                        <p>
                            Behind every healthy life is a dedicated medical
                            professional. Meet the experts who put your
                            health and well-being first.
                        </p>

                    </div>

                    {/* Doctor Cards */}
                    <div className="row g-4 doctor-card-row">

                        {/* Card 1 */}
                        <div className="col-lg-4 col-md-6">
                            <div className="xions-doctor-card">

                                <div className="doctor-card-top">
                                    <span className="doctor-index">01</span>
                                    <span className="doctor-tag">
                                        <i className="bi bi-patch-check-fill"></i>
                                        Medical Expert
                                    </span>
                                </div>

                                <div className="doctor-photo">
                                    <div className="photo-circle"></div>

                                    <div className="doctor-placeholder">
                                        <i className="bi bi-person-fill"></i>
                                    </div>

                                    <div className="photo-overlay"></div>

                                    <div className="doctor-speciality">
                                        <i className="bi bi-heart-pulse"></i>
                                        Specialization
                                    </div>
                                </div>

                                <div className="doctor-info">
                                    <span className="doctor-qualification">
                                        Medical Qualification
                                    </span>

                                    <h3>Doctor Name</h3>

                                    <p>
                                        Dedicated to providing exceptional
                                        and compassionate healthcare.
                                    </p>

                                    <div className="doctor-experience">
                                        <span>
                                            <i className="bi bi-award"></i>
                                            Qualified Professional
                                        </span>

                                        <span>
                                            <i className="bi bi-clock-history"></i>
                                            Experience
                                        </span>
                                    </div>

                                    <div className="doctor-card-bottom">
                                        <span>CARE WITH CONFIDENCE</span>
                                        <div className="doctor-arrow">
                                            <i className="bi bi-arrow-up-right"></i>
                                        </div>
                                    </div>
                                </div>

                            </div>
                        </div>

                        {/* Card 2 */}
                        <div className="col-lg-4 col-md-6">
                            <div className="xions-doctor-card">

                                <div className="doctor-card-top">
                                    <span className="doctor-index">02</span>
                                    <span className="doctor-tag">
                                        <i className="bi bi-patch-check-fill"></i>
                                        Medical Expert
                                    </span>
                                </div>

                                <div className="doctor-photo">
                                    <div className="photo-circle"></div>

                                    <div className="doctor-placeholder">
                                        <i className="bi bi-person-fill"></i>
                                    </div>

                                    <div className="photo-overlay"></div>

                                    <div className="doctor-speciality">
                                        <i className="bi bi-heart-pulse"></i>
                                        Specialization
                                    </div>
                                </div>

                                <div className="doctor-info">
                                    <span className="doctor-qualification">
                                        Medical Qualification
                                    </span>

                                    <h3>Doctor Name</h3>

                                    <p>
                                        Dedicated to providing exceptional
                                        and compassionate healthcare.
                                    </p>

                                    <div className="doctor-experience">
                                        <span>
                                            <i className="bi bi-award"></i>
                                            Qualified Professional
                                        </span>

                                        <span>
                                            <i className="bi bi-clock-history"></i>
                                            Experience
                                        </span>
                                    </div>

                                    <div className="doctor-card-bottom">
                                        <span>CARE WITH CONFIDENCE</span>
                                        <div className="doctor-arrow">
                                            <i className="bi bi-arrow-up-right"></i>
                                        </div>
                                    </div>
                                </div>

                            </div>
                        </div>

                        {/* Card 3 */}
                        <div className="col-lg-4 col-md-6">
                            <div className="xions-doctor-card">

                                <div className="doctor-card-top">
                                    <span className="doctor-index">03</span>
                                    <span className="doctor-tag">
                                        <i className="bi bi-patch-check-fill"></i>
                                        Medical Expert
                                    </span>
                                </div>

                                <div className="doctor-photo">
                                    <div className="photo-circle"></div>

                                    <div className="doctor-placeholder">
                                        <i className="bi bi-person-fill"></i>
                                    </div>

                                    <div className="photo-overlay"></div>

                                    <div className="doctor-speciality">
                                        <i className="bi bi-heart-pulse"></i>
                                        Specialization
                                    </div>
                                </div>

                                <div className="doctor-info">
                                    <span className="doctor-qualification">
                                        Medical Qualification
                                    </span>

                                    <h3>Doctor Name</h3>

                                    <p>
                                        Dedicated to providing exceptional
                                        and compassionate healthcare.
                                    </p>

                                    <div className="doctor-experience">
                                        <span>
                                            <i className="bi bi-award"></i>
                                            Qualified Professional
                                        </span>

                                        <span>
                                            <i className="bi bi-clock-history"></i>
                                            Experience
                                        </span>
                                    </div>

                                    <div className="doctor-card-bottom">
                                        <span>CARE WITH CONFIDENCE</span>
                                        <div className="doctor-arrow">
                                            <i className="bi bi-arrow-up-right"></i>
                                        </div>
                                    </div>
                                </div>

                            </div>
                        </div>

                    </div>

                    {/* Bottom Button */}
                    <div className="doctor-view-all text-center">
                        <a href="/doctors" className="doctor-view-btn">
                            Explore All Doctors
                            <i className="bi bi-arrow-up-right"></i>
                        </a>
                    </div>

                </div>
            </section>
        </div>
    )
}

export default Doctors
