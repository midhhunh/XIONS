import React from 'react'
import "./HealthcareHighlights.css"

function HealthcareHighlights() {
    return (
        <div>
            <section className="xions-showcase">

                <div className="showcase-bg-circle circle-one"></div>
                <div className="showcase-bg-circle circle-two"></div>

                <div className="container">

                    <div className="showcase-heading text-center">
                        <span className="showcase-tag">
                            <i className="bi bi-heart-pulse-fill"></i>
                            THE XIONS EXPERIENCE
                        </span>

                        <h2>
                            Healthcare With <span>A Human Touch</span>
                        </h2>

                        <p>
                            A welcoming space where care, comfort and compassion
                            come together.
                        </p>
                    </div>

                    <div className="showcase-main">

                        <div className="showcase-image">
                            <div className="image-frame">
                                <div className="image-placeholder">
                                    <i className="bi bi-hospital"></i>
                                    <span>XIONS</span>
                                </div>
                            </div>

                            <div className="floating-icon floating-heart">
                                <i className="bi bi-heart-pulse-fill"></i>
                            </div>

                            <div className="floating-icon floating-shield">
                                <i className="bi bi-shield-heart-fill"></i>
                            </div>
                        </div>

                        <div className="showcase-content">

                            <span className="content-label">
                                YOUR WELL-BEING MATTERS
                            </span>

                            <h3>
                                A Different Approach
                                <span> To Healthcare.</span>
                            </h3>

                            <p>
                                Discover a healthcare experience designed around
                                people. From the first interaction to every step
                                of the journey, XIONS represents a vision of
                                compassionate and thoughtful healthcare.
                            </p>

                            <div className="showcase-divider"></div>

                            <div className="showcase-values">

                                <div className="value-item">
                                    <div className="value-icon">
                                        <i className="bi bi-heart-fill"></i>
                                    </div>
                                    <div>
                                        <h5>Care</h5>
                                        <p>A people-first approach.</p>
                                    </div>
                                </div>

                                <div className="value-item">
                                    <div className="value-icon">
                                        <i className="bi bi-stars"></i>
                                    </div>
                                    <div>
                                        <h5>Comfort</h5>
                                        <p>A welcoming experience.</p>
                                    </div>
                                </div>

                                <div className="value-item">
                                    <div className="value-icon">
                                        <i className="bi bi-shield-check"></i>
                                    </div>
                                    <div>
                                        <h5>Confidence</h5>
                                        <p>Designed around your needs.</p>
                                    </div>
                                </div>

                            </div>

                        </div>

                    </div>

                    <div className="showcase-bottom">
                        <i className="bi bi-heart-pulse-fill"></i>
                        <span>Care Beyond Expectations</span>
                        <i className="bi bi-heart-pulse-fill"></i>
                    </div>

                </div>
            </section>
        </div>
    )
}

export default HealthcareHighlights
