import React, { useMemo, useState } from 'react'
import "./HSchedules.css"

function HSchedules() {
    const [schedules, setSchedules]=useState([
        {
            id: "DOC001",
            name: "Dr. James Mathew",
            department: "Cardiology",
            days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
            startTime: "09:00 AM",
            endTime: "05:00 PM",
            breakStart: "01:00 PM",
            breakEnd: "02:00 PM",
            status: "Working"
        },
        {
            id: "DOC002",
            name: "Dr. Sarah Thomas",
            department: "Neurology",
            days: ["Monday", "Tuesday", "Wednesday", "Friday"],
            startTime: "10:00 AM",
            endTime: "06:00 PM",
            breakStart: "01:30 PM",
            breakEnd: "02:30 PM",
            status: "Working"
        },
        {
            id: "DOC003",
            name: "Dr. Rahul Menon",
            department: "Orthopedics",
            days: ["Monday", "Wednesday", "Thursday", "Saturday"],
            startTime: "08:00 AM",
            endTime: "04:00 PM",
            breakStart: "12:00 PM",
            breakEnd: "01:00 PM",
            status: "Working"
        },
        {
            id: "DOC004",
            name: "Dr. Meera Nair",
            department: "Pediatrics",
            days: ["Monday", "Tuesday", "Thursday", "Friday", "Saturday"],
            startTime: "09:30 AM",
            endTime: "05:30 PM",
            breakStart: "01:00 PM",
            breakEnd: "02:00 PM",
            status: "On Leave"
        },
        {
            id: "DOC005",
            name: "Dr. Anjali S",
            department: "Dermatology",
            days: ["Tuesday", "Wednesday", "Thursday", "Friday"],
            startTime: "10:00 AM",
            endTime: "04:00 PM",
            breakStart: "01:00 PM",
            breakEnd: "01:30 PM",
            status: "Inactive"
        },
        {
            id: "DOC006",
            name: "Dr. Vishnu Raj",
            department: "General Medicine",
            days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
            startTime: "08:30 AM",
            endTime: "04:30 PM",
            breakStart: "12:30 PM",
            breakEnd: "01:30 PM",
            status: "Working"
        }
    ]);
    const [searchText,setSearchText]=useState("");
    const [departmentFilter,setDepartmentFilter]=useState("All");
    const [statusFilter,setStatusFilter]=useState("All");

    const [selectedSchedule,setSelectedSchedule]=useState(null);
    const [editingSchedule,setEditingSchedule]=useState(null);
    const [showModal,setShowModal]=useState(false);

    const [formData,setFormData]=useState({
        days:[],
        startTime:"",
        endTime:"",
        breakStart:"",
        breakEnd:"",
        status:"Working"
    });

    const totalDoctors=schedules.length;
    const workingDoctors=schedules.filter(item=>item.status==="Working").length;
    const doctorsOnLeave=schedules.filter(item=>item.status==="On Leave").length;
    const inactiveDoctors=schedules.filter(item=>item.status==="Inactive").length;

    const filteredSchedules=useMemo(()=>{
        const search=searchText.toLowerCase().trim();

        return schedules.filter(schedule=>{
            const matchesSearch=
                    schedule.id.toLowerCase().includes(search)||
                    schedule.name.toLowerCase().includes(search)||
                    schedule.department.toLowerCase().includes(search);

            const matchesDepartment=
                    departmentFilter==="All"||
                    schedule.department===departmentFilter;

            const matchesStatus=
                    statusFilter==="All"||
                    schedule.status===statusFilter;

            return matchesSearch && matchesDepartment && matchesStatus;
        });
    },[schedules,searchText,departmentFilter,statusFilter]);

    const handleReset=()=>{
        setSearchText("");
        setDepartmentFilter("All");
        setStatusFilter("All");
    };

    const handleEdit=(schedule)=>{
        setEditingSchedule(schedule);
        setFormData({
            days:[...schedule.days],
            startTime:schedule.startTime,
            endTime:schedule.endTime,
            breakStart:schedule.breakStart,
            breakEnd:schedule.breakEnd,
            status:schedule.status
        });
        setShowModal(true);
        setSelectedSchedule(null);
    };

    const handleChange=(e)=>{
        const {name,value}=e.target;
        setFormData(prev=>({
            ...prev,
            [name]:value
        }));
    };

    const handleDayChange=(day)=>{
        setFormData(prev=>{
            const isSelected=prev.days.includes(day);
            return{
                ...prev,
                day:isSelected?prev.days.filter(item=>item!==day):[...prev.days, day]
            };
        });
    };

    const handleSubmit =(e)=>{
        e.preventDefault();
        if(!editingSchedule) return;

        id(formData.days.length===0){
            alert("Please select at least one working day.");
            return;
        };
        if(
            !formData.startTime||
            !formData.endTime||
            !formData.breakStart||
            !formData.breakEnd
        )
        {
            alert("Please fill in all schedule time fields");
            return;
        }i
        if(
            formData.startTime>=formData.endTime||
            formData.breakStart>=formData.breakEnd||
            formData.breakStart<formData.startTime||
            formData.breakEnd>formData.endTime
        ){
            alert("Please enter valid working days and break times");
            return;
        }
    }
    return (
        <div>

        </div>
    )
}

export default HSchedules
