import React from 'react'
import "./Department.css"


const departments = [
    {
        id: '01',
        name: 'Cardiology',
        description: 'Advanced heart care, cardiac diagnosis and personalized treatment for a healthier heart.',
        icon: 'bi-heart-pulse-fill',
        specialty: 'HEART & VASCULAR CARE'
    },
    {
        id: '02',
        name: 'Neurology',
        description: 'Expert diagnosis and treatment for brain, spinal cord and nervous system conditions.',
        icon: 'bi-activity',
        specialty: 'BRAIN & NERVE CARE'
    },
    {
        id: '03',
        name: 'Orthopedics',
        description: 'Comprehensive bone, joint and muscle care to help you move with confidence.',
        icon: 'bi-universal-access',
        specialty: 'BONE & JOINT CARE'
    },
    {
        id: '04',
        name: 'Pediatrics',
        description: 'Compassionate healthcare focused on the growth and wellbeing of every child.',
        icon: 'bi-balloon-heart-fill',
        specialty: 'CHILD HEALTHCARE'
    },
    {
        id: '05',
        name: 'Dermatology',
        description: 'Specialized skin, hair and nail treatments with personalized dermatological care.',
        icon: 'bi-person-hearts',
        specialty: 'SKIN & HAIR CARE'
    },
    {
        id: '06',
        name: 'General Medicine',
        description: 'Complete primary healthcare, preventive checkups and treatment for everyday illnesses.',
        icon: 'bi-hospital-fill',
        specialty: 'COMPLETE HEALTHCARE'
    },
    {
        id: '07',
        name: 'Dentistry',
        description: 'Modern dental treatments and preventive care for a confident, healthy smile.',
        icon: 'bi-emoji-smile-fill',
        specialty: 'DENTAL HEALTHCARE'
    },
    {
        id: '08',
        name: 'Ophthalmology',
        description: 'Comprehensive eye examinations, vision care and advanced eye treatments.',
        icon: 'bi-eye-fill',
        specialty: 'EYE & VISION CARE'
    }
];

function Departments() {
    return (
        <div>
            <section className="xions-departments" id="departments">

                {/* Decorative Background */}
                <div className="department-glow glow-one"></div>
                <div className="department-glow glow-two"></div>
                <div className="department-orbit"></div>

                <div className="container">

                    {/* Section Heading */}
                    <div className="department-heading text-center">

                        <div className="department-eyebrow">
                            <span></span>
                            OUR MEDICAL EXPERTISE
                            <span></span>
                        </div>

                        <h2>
                            Care for every
                            <span> stage of life.</span>
                        </h2>

                        <p>
                            Explore our specialized medical departments,
                            where advanced technology meets compassionate care.
                        </p>

                        <div className="department-heading-line"></div>

                    </div>

                    {/* Department Cards */}
                    <div className="row g-4 department-grid">

                        {departments.map((department, index) => (

                            <div
                                className="col-lg-3 col-md-6 col-sm-6"
                                key={department.id}
                            >

                                <div
                                    className="department-card"
                                    style={{ '--card-index': index }}
                                >

                                    <div className="department-card-top">

                                        <span className="department-number">
                                            {department.id}
                                        </span>

                                        <span className="department-arrow">
                                            <i className="bi bi-arrow-up-right"></i>
                                        </span>

                                    </div>

                                    <div className="department-icon-box">
                                        <i className={`bi ${department.icon}`}></i>
                                    </div>

                                    <span className="department-specialty">
                                        {department.specialty}
                                    </span>

                                    <h3>{department.name}</h3>

                                    <p>{department.description}</p>

                                    <a href="/departments" className="department-link">
                                        Explore Department
                                        <i className="bi bi-arrow-right"></i>
                                    </a>

                                    <div className="department-card-bottom"></div>

                                </div>

                            </div>

                        ))}

                    </div>

                    {/* Bottom CTA */}
                    <div className="department-bottom">

                        <div>
                            <span>YOUR HEALTH DESERVES EXPERT CARE</span>
                            <h3>Find the right care for your needs.</h3>
                        </div>

                        <a href="/departments" className="department-view-btn">
                            View All Departments
                            <i className="bi bi-arrow-up-right"></i>
                        </a>

                    </div>

                </div>

            </section>
        </div>
    )
}

export default Departments
