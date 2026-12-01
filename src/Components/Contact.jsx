import React from 'react'
import "./Contact.css"

function Contact() {
    return (
        <div>
            <div className="xions-contact-page" id="contact">

                {/* Hero Section */}
                <section className="contact-hero">
                    <div className="container">
                        <div className="contact-hero-content">
                            <span className="contact-badge">
                                <i className="bi bi-chat-heart-fill"></i>
                                WE ARE HERE FOR YOU
                            </span>

                            <h1>
                                Get In <span>Touch</span>
                            </h1>

                            <p>
                                Have a question or need assistance?
                                We are always happy to hear from you.
                            </p>

                            <div className="contact-breadcrumb">
                                <a href="/">Home</a>
                                <i className="bi bi-chevron-right"></i>
                                <span>Contact Us</span>
                            </div>
                        </div>

                        <div className="contact-hero-icon">
                            <i className="bi bi-headset"></i>
                            <div className="hero-icon-pulse"></div>
                        </div>
                    </div>
                </section>

                {/* Contact Information */}
                <section className="contact-info-section">
                    <div className="container">

                        <div className="contact-section-heading text-center">
                            <span>CONTACT INFORMATION</span>
                            <h2>Let's Start a <strong>Conversation</strong></h2>
                            <p>
                                Reach out to us through any of the following channels.
                            </p>
                        </div>

                        <div className="row g-4">

                            <div className="col-lg-4 col-md-6">
                                <div className="contact-info-card">
                                    <div className="contact-info-icon">
                                        <i className="bi bi-geo-alt-fill"></i>
                                    </div>
                                    <h4>Our Location</h4>
                                    <p>Hospital address will appear here.</p>
                                </div>
                            </div>

                            <div className="col-lg-4 col-md-6">
                                <div className="contact-info-card">
                                    <div className="contact-info-icon">
                                        <i className="bi bi-telephone-fill"></i>
                                    </div>
                                    <h4>Phone Number</h4>
                                    <p>Hospital contact number will appear here.</p>
                                </div>
                            </div>

                            <div className="col-lg-4 col-md-6">
                                <div className="contact-info-card">
                                    <div className="contact-info-icon">
                                        <i className="bi bi-envelope-fill"></i>
                                    </div>
                                    <h4>Email Address</h4>
                                    <p>Hospital email address will appear here.</p>
                                </div>
                            </div>

                        </div>
                    </div>
                </section>

                {/* Contact Form */}
                <section className="contact-form-section">
                    <div className="container">
                        <div className="row g-5 align-items-stretch">

                            {/* Left Content */}
                            <div className="col-lg-5">
                                <div className="contact-form-info">

                                    <span className="form-label-tag">
                                        CONTACT XIONS
                                    </span>

                                    <h2>
                                        We Would Love
                                        <span> To Hear From You.</span>
                                    </h2>

                                    <p>
                                        Whether you have a general enquiry,
                                        need assistance, or want to know more
                                        about our services, send us a message.
                                    </p>

                                    <div className="contact-support-box">
                                        <div className="support-icon">
                                            <i className="bi bi-heart-pulse-fill"></i>
                                        </div>

                                        <div>
                                            <h5>Your Health Matters</h5>
                                            <p>
                                                Your questions and concerns
                                                deserve attention.
                                            </p>
                                        </div>
                                    </div>

                                    <div className="contact-decoration">
                                        <i className="bi bi-hospital"></i>
                                    </div>

                                </div>
                            </div>

                            {/* Right Form */}
                            <div className="col-lg-7">
                                <div className="contact-form-card">

                                    <div className="contact-form-heading">
                                        <h3>Send Us a Message</h3>
                                        <p>
                                            Fill in the details below and
                                            share your enquiry with us.
                                        </p>
                                    </div>

                                    <form>

                                        <div className="row g-4">

                                            <div className="col-md-6">
                                                <label>Full Name</label>
                                                <div className="contact-input">
                                                    <i className="bi bi-person"></i>
                                                    <input
                                                        type="text"
                                                        placeholder="Enter your name"
                                                    />
                                                </div>
                                            </div>

                                            <div className="col-md-6">
                                                <label>Email Address</label>
                                                <div className="contact-input">
                                                    <i className="bi bi-envelope"></i>
                                                    <input
                                                        type="email"
                                                        placeholder="Enter your email"
                                                    />
                                                </div>
                                            </div>

                                            <div className="col-md-6">
                                                <label>Mobile Number</label>
                                                <div className="contact-input">
                                                    <i className="bi bi-telephone"></i>
                                                    <input
                                                        type="tel"
                                                        placeholder="Enter mobile number"
                                                    />
                                                </div>
                                            </div>

                                            <div className="col-md-6">
                                                <label>Subject</label>
                                                <div className="contact-input">
                                                    <i className="bi bi-chat-left-text"></i>
                                                    <select defaultValue="">
                                                        <option value="" disabled>
                                                            Select subject
                                                        </option>
                                                        <option>General Enquiry</option>
                                                        <option>Appointment Enquiry</option>
                                                        <option>Medical Services</option>
                                                        <option>Feedback</option>
                                                        <option>Other</option>
                                                    </select>
                                                </div>
                                            </div>

                                            <div className="col-12">
                                                <label>Your Message</label>
                                                <div className="contact-input contact-textarea">
                                                    <i className="bi bi-pencil-square"></i>
                                                    <textarea
                                                        rows="5"
                                                        placeholder="Write your message here..."
                                                    ></textarea>
                                                </div>
                                            </div>

                                            <div className="col-12">
                                                <button
                                                    type="button"
                                                    className="contact-submit-btn"
                                                >
                                                    Send Message
                                                    <i className="bi bi-arrow-right"></i>
                                                </button>
                                            </div>

                                        </div>
                                    </form>

                                </div>
                            </div>

                        </div>
                    </div>
                </section>

                {/* Location Section */}
                <section className="contact-location-section">
                    <div className="container">

                        <div className="contact-section-heading text-center">
                            <span>FIND US</span>
                            <h2>Visit <strong>XIONS</strong></h2>
                            <p>
                                We look forward to welcoming you.
                            </p>
                        </div>

                        <div className="contact-map-placeholder">
                            <div className="map-content">
                                <div className="map-pin">
                                    <i className="bi bi-geo-alt-fill"></i>
                                </div>

                                <h4>XIONS Hospital</h4>
                                <p>Hospital location will be displayed here.</p>
                            </div>
                        </div>

                    </div>
                </section>

            </div>
        </div>
    )
}

export default Contact
