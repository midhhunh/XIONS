import React, { useState } from 'react'
import "./MyAppointments.css"

function MyAppointments() {
    const [appointments, setAppointments] = useState([
        {
            id: 1,
            patientId: "PAT-1024",
            name: "Arun Kumar",
            age: 32,
            gender: "Male",
            phone: "9876543210",
            date: "2026-12-05",
            time: "09:00 AM",
            type: "General Consultation",
            status: "Confirmed",
            initials: "AK"
        },
        {
            id: 2,
            patientId: "PAT-1025",
            name: "Meera Nair",
            age: 28,
            gender: "Female",
            phone: "9876543211",
            date: "2026-12-05",
            time: "10:30 AM",
            type: "Follow-up",
            status: "Pending",
            initials: "MN"
        },
        {
            id: 3,
            patientId: "PAT-1026",
            name: "Rahul Menon",
            age: 45,
            gender: "Male",
            phone: "9876543212",
            date: "2026-12-05",
            time: "11:30 AM",
            type: "Regular Checkup",
            status: "Confirmed",
            initials: "RM"
        },
        {
            id: 4,
            patientId: "PAT-1027",
            name: "Anjali S",
            age: 25,
            gender: "Female",
            phone: "9876543213",
            date: "2026-12-06",
            time: "02:00 PM",
            type: "General Consultation",
            status: "Cancelled",
            initials: "AS"
        },
        {
            id: 5,
            patientId: "PAT-1028",
            name: "Vishnu Raj",
            age: 38,
            gender: "Male",
            phone: "9876543214",
            date: "2026-12-06",
            time: "03:30 PM",
            type: "Follow-up",
            status: "Pending",
            initials: "VR"
        },
        {
            id: 6,
            patientId: "PAT-1029",
            name: "Divya Mohan",
            age: 30,
            gender: "Female",
            phone: "9876543215",
            date: "2026-12-07",
            time: "10:00 AM",
            type: "General Consultation",
            status: "Completed",
            initials: "DM"
        }
    ]);

    
    return (
        <div>

        </div>
    )
}

export default MyAppointments
