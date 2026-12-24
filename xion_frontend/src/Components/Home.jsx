import React from 'react'
import Header from '../layouts/Header';
import About from './About';
import Departments from './Departments';
import Doctors from './Doctors';
import WhyChooseUs from './WhyChooseUs';
import HealthcareHighlights from './HealthcareHighlights';
import Contact from './Contact';
import Footer from '../layouts/Footer';
import { Link } from 'react-router-dom';


function Home() {
    // const navigate=Navigate();
    return (
        <>
            <Header />
            <section className="xions-premium-hero" id="home">

                {/* Main Hero */}
                <div className="container-fluid px-lg-5">

                    <div className="premium-hero-grid">

                        {/* Left Editorial Content */}
                        <div className="premium-hero-content">

                            <div className="hero-eyebrow">
                                <span className="eyebrow-line"></span>
                                ADVANCED HEALTHCARE. HUMAN CARE.
                            </div>

                            <h1>
                                A new standard
                                <br />
                                of <span>healthcare.</span>
                            </h1>

                            <p className="premium-hero-description">
                                Better care begins with better connections.
                                Discover a smarter healthcare experience
                                where trusted professionals, modern technology
                                and compassionate care come together.
                            </p>

                            <div className="premium-hero-actions">

                                {/* <a href="/appointments" className="premium-primary-btn">
                                    Schedule a Visit
                                    <i className="bi bi-arrow-up-right"></i>
                                </a> */}

                                <Link to="/patient-dashboard/appointments" className="premium-primary-btn">
                                    Schedule a Visit
                                    <i className="bi bi-arrow-up-right"></i>
                                </Link>

                                <a href="#departments" className="premium-text-btn">
                                    Discover XIONS
                                    <i className="bi bi-arrow-down-right"></i>
                                </a>

                            </div>

                            <div className="hero-bottom-note">
                                <span>01</span>
                                <div></div>
                                <p>YOUR HEALTH. OUR COMMITMENT.</p>
                            </div>

                        </div>

                        {/* Cinematic Image */}
                        <div className="premium-hero-visual">

                            <img
                                src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=1200&auto=format&fit=crop&q=90"
                                alt="Healthcare professional"
                                className="premium-hero-image"
                            />

                            <div className="premium-image-shade"></div>

                            <div className="image-caption">
                                <span>CARE THAT MOVES YOU FORWARD</span>
                                <i className="bi bi-plus-lg"></i>
                            </div>

                            <div className="image-side-label">
                                XIONS HEALTHCARE
                            </div>

                        </div>

                    </div>

                </div>

                {/* Appointment Strip */}
                <div className="premium-appointment-strip">

                    <div className="container-fluid px-lg-5">

                        <div className="appointment-strip-content">

                            <div className="appointment-intro">
                                <span className="appointment-number">01 /</span>
                                <div>
                                    <h5>Let's get you the care you need.</h5>
                                    <p>Your next step towards better health starts here.</p>
                                </div>
                            </div>

                            <div className="appointment-strip-links">

                                <Link to="/patient-dashboard/book-appointment">
                                    <i className="bi bi-calendar2-week"></i>
                                    Book Appointment
                                    <i className="bi bi-arrow-up-right"></i>
                                </Link>

                                <a href="#departments">
                                    Explore Departments
                                    <i className="bi bi-arrow-right"></i>
                                </a>

                            </div>

                        </div>

                    </div>

                </div>

                {/* Brand Statement */}
                <div className="container-fluid px-lg-5">
                    <div className="hero-brand-statement">
                        <span>MORE THAN MEDICINE.</span>
                        <span> A BETTER WAY TO EXPERIENCE HEALTHCARE.</span>
                    </div>
                </div>
                <About />
                <Departments />
                <Doctors />
                <WhyChooseUs />
                <HealthcareHighlights />
                <Contact />
            </section>
            <Footer />
        </>
    )
}

export default Home
