import React from 'react'
import "./WhyChooseUs.css"

function WhyChooseUs() {
    const features = [
        {
            number: "01",
            icon: "bi-hospital",
            title: "Advanced Medical Facilities",
            description:
                "Modern medical infrastructure and advanced technology to support accurate diagnosis and effective treatment."
        },
        {
            number: "02",
            icon: "bi-person-hearts",
            title: "Expert Medical Professionals",
            description:
                "Experienced healthcare professionals dedicated to delivering quality treatment and compassionate care."
        },
        {
            number: "03",
            icon: "bi-heart-pulse",
            title: "Patient-Centered Care",
            description:
                "Every patient receives personalized attention, thoughtful guidance and care throughout their journey."
        },
        {
            number: "04",
            icon: "bi-calendar2-check",
            title: "Easy Appointment Booking",
            description:
                "A convenient appointment experience designed to help patients connect with the right medical specialists."
        },
        {
            number: "05",
            icon: "bi-shield-check",
            title: "Safety & Trust",
            description:
                "We prioritize patient safety, confidentiality and professional healthcare standards at every step."
        },
        {
            number: "06",
            icon: "bi-headset",
            title: "Dedicated Patient Support",
            description:
                "Our support team is committed to helping patients with information, assistance and healthcare guidance."
        }
    ];
    return (
        <div>
            <section className="xions-why-section" id="why-choose-us">

                {/* Background Decorations */}
                <div className="why-glow why-glow-one"></div>
                <div className="why-glow why-glow-two"></div>

                <div className="container position-relative">

                    {/* Section Heading */}
                    <div className="why-heading text-center">

                        <span className="why-eyebrow">
                            <span></span>
                            THE XIONS DIFFERENCE
                            <span></span>
                        </span>

                        <h2>
                            Why Patients
                            <br />
                            <span>Choose XIONS.</span>
                        </h2>

                        <p>
                            Exceptional healthcare goes beyond treatment.
                            It is about trust, technology, expertise and
                            a genuine commitment to every patient's well-being.
                        </p>

                    </div>

                    {/* Feature Cards */}
                    <div className="row g-4 why-card-grid">

                        {features.map((feature) => (
                            <div className="col-lg-4 col-md-6" key={feature.number}>

                                <div className="why-feature-card">

                                    <div className="why-card-top">
                                        <span className="why-number">
                                            {feature.number}
                                        </span>

                                        <div className="why-icon">
                                            <i className={`bi ${feature.icon}`}></i>
                                        </div>
                                    </div>

                                    <div className="why-card-content">
                                        <h3>{feature.title}</h3>

                                        <p>{feature.description}</p>
                                    </div>

                                    <div className="why-card-footer">
                                        <span>XIONS HEALTHCARE</span>

                                        <i className="bi bi-arrow-up-right"></i>
                                    </div>

                                    <div className="why-card-shine"></div>

                                </div>

                            </div>
                        ))}

                    </div>

                    {/* Bottom Highlight */}
                    <div className="why-highlight">

                        <div className="why-highlight-icon">
                            <i className="bi bi-heart-pulse-fill"></i>
                        </div>

                        <div className="why-highlight-text">
                            <span>OUR COMMITMENT TO YOU</span>
                            <h3>Your Health. Our Priority. Always.</h3>
                            <p>
                                Combining medical excellence with human
                                compassion to make every healthcare experience
                                meaningful.
                            </p>
                        </div>

                        <a href="/about" className="why-highlight-btn">
                            Discover Our Story
                            <i className="bi bi-arrow-up-right"></i>
                        </a>

                    </div>

                </div>
            </section>
        </div>
    )
}

export default WhyChooseUs
