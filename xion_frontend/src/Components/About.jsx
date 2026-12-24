import React from 'react'

function About() {
    return (
        <section className="xions-about-section" id="about">

            <div className="container">

                {/* Section Heading */}
                <div className="about-top-heading">
                    <span className="about-overline">
                        <span className="overline-line"></span>
                        THE XIONS DIFFERENCE
                    </span>
                    <span className="about-index">01 — ABOUT US</span>
                </div>

                <div className="row align-items-center">

                    {/* IMAGE AREA */}
                    <div className="col-lg-6">

                        <div className="about-visual">

                            <div className="about-image-frame">

                                <img
                                    src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=1200&auto=format&fit=crop&q=90"
                                    alt="Modern healthcare facility"
                                    className="about-main-image"
                                />

                                <div className="about-image-overlay"></div>

                                <div className="about-image-caption">
                                    <span>01 / 03</span>
                                    <span>CARE THAT MATTERS</span>
                                </div>

                            </div>

                            {/* Decorative Element */}
                            <div className="about-decorative-frame"></div>

                            {/* Floating Information */}
                            <div className="about-floating-card">
                                <div className="floating-icon">
                                    <i className="bi bi-heart-pulse-fill"></i>
                                </div>

                                <div>
                                    <span>OUR PHILOSOPHY</span>
                                    <h5>People First.</h5>
                                    <p>Always.</p>
                                </div>
                            </div>

                            {/* Vertical Label */}
                            <div className="about-vertical-label">
                                XIONS HEALTHCARE
                            </div>

                        </div>

                    </div>


                    {/* CONTENT AREA */}
                    <div className="col-lg-6">

                        <div className="about-content">

                            <span className="about-subtitle">
                                MORE THAN MEDICINE
                            </span>

                            <h2>
                                A healthier life
                                <br />
                                begins with
                                <br />
                                <span>better care.</span>
                            </h2>

                            <div className="about-description-line"></div>

                            <p className="about-description">
                                At XIONS, we believe healthcare should be
                                more than just treatment. It should be an
                                experience built on trust, compassion and
                                innovation.
                            </p>

                            <p className="about-description secondary">
                                We bring together experienced medical
                                professionals, modern healthcare facilities
                                and a patient-first approach to deliver
                                reliable and personalized healthcare.
                                Because your wellbeing deserves nothing less.
                            </p>


                            {/* FEATURE HIGHLIGHTS */}
                            <div className="about-features">

                                <div className="about-feature">
                                    <div className="feature-number">01</div>

                                    <div className="feature-icon">
                                        <i className="bi bi-person-check"></i>
                                    </div>

                                    <div className="feature-text">
                                        <h5>Expert Professionals</h5>
                                        <p>Dedicated specialists focused on your wellbeing.</p>
                                    </div>

                                    <i className="bi bi-arrow-up-right feature-arrow"></i>
                                </div>


                                <div className="about-feature">
                                    <div className="feature-number">02</div>

                                    <div className="feature-icon">
                                        <i className="bi bi-hospital"></i>
                                    </div>

                                    <div className="feature-text">
                                        <h5>Advanced Facilities</h5>
                                        <p>Modern technology for better healthcare experiences.</p>
                                    </div>

                                    <i className="bi bi-arrow-up-right feature-arrow"></i>
                                </div>


                                <div className="about-feature">
                                    <div className="feature-number">03</div>

                                    <div className="feature-icon">
                                        <i className="bi bi-heart-pulse"></i>
                                    </div>

                                    <div className="feature-text">
                                        <h5>Patient-Centred Care</h5>
                                        <p>Every patient matters. Every moment counts.</p>
                                    </div>

                                    <i className="bi bi-arrow-up-right feature-arrow"></i>
                                </div>

                            </div>


                            {/* BOTTOM ACTION */}
                            <div className="about-actions">

                                <a href="#departments" className="about-primary-btn">
                                    Explore Our Expertise
                                    <i className="bi bi-arrow-up-right"></i>
                                </a>

                                <div className="about-signature">
                                    <span>YOUR HEALTH.</span>
                                    <strong>OUR COMMITMENT.</strong>
                                </div>

                            </div>

                        </div>

                    </div>

                </div>


                {/* BOTTOM BRAND LINE */}
                <div className="about-bottom-line">
                    <span>MORE THAN HEALTHCARE.</span>
                    <div></div>
                    <span>A BETTER WAY TO LIVE.</span>
                </div>

            </div>

        </section>
    )
}

export default About
