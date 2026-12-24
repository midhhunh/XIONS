import React, { useEffect, useMemo, useState } from 'react'
import "./HDoctors.css"
import axios from 'axios';

const API_URL="http://localhost:1001/api/doctor";

function HDoctors() {
    const [doctors, setDoctors] = useState([]);
    const [loading,setLoading]=useState(true);
    const [error,setError]=useState("");
    const [actionLoading,setActionLoading]=useState("");

    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("All");
    const [departmentFilter, setDepartmentFilter] = useState("All");

    const [selectedDoctor, setSelectedDoctor] = useState(null);
    const [showViewModal, setShowViewModal] = useState(false);


    //fetch all doctors
    const fetchDoctors=async ()=>{
        try{
            setLoading(true);
            setError("");

            const response=await axios.get(
                `${API_URL}/admin/all`,
                {withCredentials:true}
            );
            setDoctors(response.data.doctors || []);
            
        }catch(error){
            console.error("Fetch doctors Error:",error);
            
            setError(
                error.response?.data?.message || "Unable to fetch doctors. Please try again."
            );
        }finally{
            setLoading(false);
        }
    };

    useEffect(()=>{
        fetchDoctors();
    },[]);

    //map backend status
    const getDoctorStatus=(doctor)=>{
        if(doctor.approvalStatus==="Pending"){
            return "Pending";
        }
        if(doctor.approvalStatus === "Approved" && doctor.isActive){
            return "Active";
        }
        return "Inactive";
    };

    const totalDoctors = doctors.length;
    const activeDoctors = doctors.filter(doctor => getDoctorStatus(doctor) === "Active").length;
    const pendingDoctors = doctors.filter(doctor => getDoctorStatus(doctor) === "Pending").length;
    const inactiveDoctors = doctors.filter(doctor => getDoctorStatus(doctor) === "Inactive").length;

    const filteredDoctors = useMemo(() => {
        return doctors.filter(doctor => {
            const searchText = search.toLowerCase();
            const doctorId=doctor._id || "";

            const matchesSearch =
                doctor.name?.toLowerCase().includes(searchText) ||
                doctorId.toLowerCase().includes(searchText) ||
                doctor.email?.toLowerCase().includes(searchText) ||
                doctor.specialization?.toLowerCase().includes(searchText);

            const matchesStatus =
                statusFilter === "All" ||
                getDoctorStatus(doctor) === statusFilter;

            const matchesDepartment =
                departmentFilter === "All" ||
                doctor.specialization === departmentFilter;

            return matchesSearch && matchesStatus && matchesDepartment;
        });
    }, [doctors, search, statusFilter, departmentFilter]);

    const handleView = (doctor) => {
        setSelectedDoctor(doctor);
        setShowViewModal(true);
    };

     // APPROVE / REJECT DOCTOR

    const handleStatusChange = async (doctorId, newStatus) => {

        try{
            setActionLoading(doctorId);
            const action=newStatus === "Active" ? "approve" : "reject";

            const response= await axios.patch(
                `${API_URL}/admin/${doctorId}/${action}`,
                {},
                {withCredentials:true}
            );
            if(response.data.success){
                await fetchDoctors();

                if (selectedDoctor?._id === doctorId) {
            setSelectedDoctor(prev => ({
                ...prev,
                approvalStatus:
                    newStatus === "Active" ? "Approved" : "Rejected",
                    isActive:newStatus === "Active"
            }));
        }
            }
        }catch(error){
            console.error("Doctor Status Error:",error);
            
            alert(error.response?.data?.message || "Unable to update doctor status");
        }finally{
            setActionLoading("");
        }
    };
    const handleReset = () => {
        setSearch("");
        setStatusFilter("All");
        setDepartmentFilter("All");
    };

    //date format
    const formatDate=(date)=>{
        if(!date) return "N/A";

        return new Date(date).toLocaleDateString("en-IN",{
            day:"2-digit",
            month:"short",
            year:"numeric"
        });
    };
    return (
        <div className="hospital-doctors">

            {/* Page Header */}
            <div className="hospital-doctors-header">
                <div>
                    <span className="hospital-page-eyebrow">
                        HOSPITAL MANAGEMENT
                    </span>

                    <h2>Doctors Management</h2>

                    <p>
                        Manage doctor profiles, applications and hospital
                        department assignments.
                    </p>
                </div>
            </div>


            {/* Statistics */}
            <div className="hospital-doctor-stats">

                <div className="hospital-doctor-stat-card">
                    <div className="hospital-doctor-stat-icon red">
                        <i className="bi bi-person-badge"></i>
                    </div>
                    <div>
                        <span>Total Doctors</span>
                        <h3>{totalDoctors}</h3>
                    </div>
                </div>

                <div className="hospital-doctor-stat-card">
                    <div className="hospital-doctor-stat-icon green">
                        <i className="bi bi-person-check"></i>
                    </div>
                    <div>
                        <span>Active Doctors</span>
                        <h3>{activeDoctors}</h3>
                    </div>
                </div>

                <div className="hospital-doctor-stat-card">
                    <div className="hospital-doctor-stat-icon orange">
                        <i className="bi bi-hourglass-split"></i>
                    </div>
                    <div>
                        <span>Pending Applications</span>
                        <h3>{pendingDoctors}</h3>
                    </div>
                </div>

                <div className="hospital-doctor-stat-card">
                    <div className="hospital-doctor-stat-icon purple">
                        <i className="bi bi-person-x"></i>
                    </div>
                    <div>
                        <span>Inactive Doctors</span>
                        <h3>{inactiveDoctors}</h3>
                    </div>
                </div>

            </div>


            {/* Doctors Table */}
            <div className="hospital-doctor-table-panel">

                <div className="hospital-doctor-table-heading">
                    <div>
                        <h4>Registered Doctors</h4>
                        <p>View and manage doctors in your hospital</p>
                    </div>

                    <span className="hospital-doctor-count">
                        {filteredDoctors.length} Doctors
                    </span>
                </div>


                {/* Filters */}
                <div className="hospital-doctor-filters">

                    <div className="hospital-doctor-search">
                        <i className="bi bi-search"></i>

                        <input
                            type="text"
                            placeholder="Search doctor, ID, email..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />

                        {search && (
                            <button
                                type="button"
                                onClick={() => setSearch("")}
                                aria-label="Clear search"
                            >
                                <i className="bi bi-x"></i>
                            </button>
                        )}
                    </div>


                    <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                    >
                        <option value="All">All Status</option>
                        <option value="Active">Active</option>
                        <option value="Pending">Pending</option>
                        <option value="Inactive">Inactive</option>
                    </select>


                    <select
                        value={departmentFilter}
                        onChange={(e) => setDepartmentFilter(e.target.value)}
                    >
                        <option value="All">All Departments</option>

                        {[...new Set(
                            doctors.map(doctor => doctor.specialization)
                                .filter(Boolean)
                        )].map(department => (
                            <option key={department} value={department}>
                                {department}
                            </option>
                        ))}
                    </select>


                    <button
                        type="button"
                        className="hospital-doctor-reset-btn"
                        onClick={handleReset}
                    >
                        <i className="bi bi-arrow-counterclockwise"></i>
                        Reset
                    </button>

                </div>


                {/* Table */}
                <div className="hospital-doctor-table-wrapper">

                    <table className="hospital-doctor-table">

                        <thead>
                            <tr>
                                <th>DOCTOR</th>
                                <th>DOCTOR ID</th>
                                <th>DEPARTMENT</th>
                                <th>EXPERIENCE</th>
                                <th>STATUS</th>
                                <th>ACTIONS</th>
                            </tr>
                        </thead>


                        <tbody>

                            {loading ? (

                                <tr>
                                    <td colSpan="6">
                                        <div className="hospital-doctor-empty">
                                            <h5>Loading Doctors...</h5>
                                            <p>Please wait while we fetch doctor records.</p>
                                        </div>
                                    </td>
                                </tr>

                            ) : error ? (

                                <tr>
                                    <td colSpan="6">
                                        <div className="hospital-doctor-empty">
                                            <i className="bi bi-exclamation-circle"></i>
                                            <h5>Unable to Load Doctors</h5>
                                            <p>{error}</p>

                                            <button
                                                type="button"
                                                onClick={fetchDoctors}
                                            >
                                                Try Again
                                            </button>
                                        </div>
                                    </td>
                                </tr>

                            ) : filteredDoctors.length > 0 ? (

                                filteredDoctors.map(doctor => {

                                    const status = getDoctorStatus(doctor);

                                    return (

                                        <tr key={doctor._id}>

                                            <td>
                                                <div className="hospital-doctor-person">

                                                    <div className="hospital-doctor-avatar">
                                                        {doctor.name
                                                            ?.replace(/^Dr\.\s*/i, "")
                                                            .charAt(0)}
                                                    </div>

                                                    <div>
                                                        <strong>{doctor.name}</strong>
                                                        <span>{doctor.email}</span>
                                                    </div>

                                                </div>
                                            </td>


                                            <td>
                                                <span className="hospital-doctor-id">
                                                    {doctor._id?.slice(-8).toUpperCase()}
                                                </span>
                                            </td>


                                            <td>
                                                <span className="hospital-doctor-department">
                                                    {doctor.specialization}
                                                </span>
                                            </td>


                                            <td>
                                                {doctor.experience} Years
                                            </td>


                                            <td>
                                                <span
                                                    className={`hospital-doctor-status ${status.toLowerCase()}`}
                                                >
                                                    {status}
                                                </span>
                                            </td>


                                            <td>
                                                <div className="hospital-doctor-actions">

                                                    <button
                                                        type="button"
                                                        className="view"
                                                        title="View Details"
                                                        onClick={() => handleView(doctor)}
                                                    >
                                                        <i className="bi bi-eye"></i>
                                                    </button>


                                                    {status === "Pending" && (
                                                        <>

                                                            <button
                                                                type="button"
                                                                className="approve"
                                                                title="Approve Doctor"
                                                                disabled={actionLoading === doctor._id}
                                                                onClick={() =>
                                                                    handleStatusChange(
                                                                        doctor._id,
                                                                        "Active"
                                                                    )
                                                                }
                                                            >
                                                                <i className="bi bi-check-lg"></i>
                                                            </button>


                                                            <button
                                                                type="button"
                                                                className="reject"
                                                                title="Reject Application"
                                                                disabled={actionLoading === doctor._id}
                                                                onClick={() =>
                                                                    handleStatusChange(
                                                                        doctor._id,
                                                                        "Inactive"
                                                                    )
                                                                }
                                                            >
                                                                <i className="bi bi-x-lg"></i>
                                                            </button>

                                                        </>
                                                    )}

                                                </div>
                                            </td>

                                        </tr>

                                    );

                                })

                            ) : (

                                <tr>
                                    <td colSpan="6">
                                        <div className="hospital-doctor-empty">
                                            <i className="bi bi-person-exclamation"></i>
                                            <h5>No Doctors Found</h5>
                                            <p>
                                                Try changing your search or filter criteria.
                                            </p>
                                        </div>
                                    </td>
                                </tr>

                            )}

                        </tbody>

                    </table>

                </div>

            </div>


            {/* View Doctor Modal */}
            {showViewModal && selectedDoctor && (

                <div
                    className="hospital-doctor-modal-overlay"
                    onClick={() => setShowViewModal(false)}
                >

                    <div
                        className="hospital-doctor-modal"
                        onClick={(e) => e.stopPropagation()}
                    >

                        <div className="hospital-doctor-modal-header">

                            <div>
                                <span>DOCTOR INFORMATION</span>
                                <h4>Doctor Details</h4>
                            </div>

                            <button
                                type="button"
                                onClick={() => setShowViewModal(false)}
                                aria-label="Close"
                            >
                                <i className="bi bi-x-lg"></i>
                            </button>

                        </div>


                        <div className="hospital-doctor-detail-banner">

                            <div className="hospital-doctor-avatar large">
                                {selectedDoctor.name
                                    ?.replace(/^Dr\.\s*/i, "")
                                    .charAt(0)}
                            </div>

                            <div>
                                <h4>{selectedDoctor.name}</h4>

                                <p>{selectedDoctor.specialization}</p>

                                <span
                                    className={`hospital-doctor-status ${getDoctorStatus(selectedDoctor).toLowerCase()}`}
                                >
                                    {getDoctorStatus(selectedDoctor)}
                                </span>
                            </div>

                        </div>


                        <div className="hospital-doctor-detail-grid">

                            <div>
                                <span>Doctor ID</span>
                                <strong>{selectedDoctor._id}</strong>
                            </div>

                            <div>
                                <span>Department</span>
                                <strong>{selectedDoctor.specialization}</strong>
                            </div>

                            <div>
                                <span>Email Address</span>
                                <strong>{selectedDoctor.email}</strong>
                            </div>

                            <div>
                                <span>Mobile Number</span>
                                <strong>{selectedDoctor.mobile}</strong>
                            </div>

                            <div>
                                <span>Qualification</span>
                                <strong>{selectedDoctor.qualification}</strong>
                            </div>

                            <div>
                                <span>Experience</span>
                                <strong>{selectedDoctor.experience} Years</strong>
                            </div>

                            <div>
                                <span>Joined Date</span>
                                <strong>{formatDate(selectedDoctor.joiningDate)}</strong>
                            </div>

                            <div>
                                <span>Registration Number</span>
                                <strong>{selectedDoctor.reg_no}</strong>
                            </div>

                        </div>


                        <div className="hospital-doctor-modal-footer">

                            <button
                                type="button"
                                onClick={() => setShowViewModal(false)}
                            >
                                Close
                            </button>

                        </div>

                    </div>

                </div>

            )}

        </div>
    )
}

export default HDoctors
