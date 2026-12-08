import React, { useMemo, useState } from 'react'
import "./HStaff.css"

function HStaff() {
    const [staff,setStaff]=useState([
        {
            id: "STF001",
            name: "Arun Kumar",
            email: "arun.kumar@gmail.com",
            phone: "9876543210",
            gender: "Male",
            qualification: "B.Com",
            experience: 4,
            address: "Kochi, Kerala",
            status: "Active",
            joinedDate: "2024-04-12"
        },
        {
            id: "STF002",
            name: "Meera Nair",
            email: "meera.nair@gmail.com",
            phone: "9876543211",
            gender: "Female",
            qualification: "B.Sc",
            experience: 3,
            address: "Thrissur, Kerala",
            status: "Active",
            joinedDate: "2024-06-18"
        },
        {
            id: "STF003",
            name: "Rahul Menon",
            email: "rahul.menon@gmail.com",
            phone: "9876543212",
            gender: "Male",
            qualification: "BBA",
            experience: 2,
            address: "Ernakulam, Kerala",
            status: "Pending",
            joinedDate: "2026-11-20"
        },
        {
            id: "STF004",
            name: "Anjali S",
            email: "anjali.s@gmail.com",
            phone: "9876543213",
            gender: "Female",
            qualification: "B.Com",
            experience: 5,
            address: "Kottayam, Kerala",
            status: "Active",
            joinedDate: "2024-08-10"
        },
        {
            id: "STF005",
            name: "Vishnu Raj",
            email: "vishnu.raj@gmail.com",
            phone: "9876543214",
            gender: "Male",
            qualification: "BA",
            experience: 1,
            address: "Alappuzha, Kerala",
            status: "Inactive",
            joinedDate: "2025-01-15"
        },
        {
            id: "STF006",
            name: "Divya Mohan",
            email: "divya.mohan@gmail.com",
            phone: "9876543215",
            gender: "Female",
            qualification: "B.Sc",
            experience: 3,
            address: "Palakkad, Kerala",
            status: "Pending",
            joinedDate: "2026-11-22"
        }
    ]);
    const [search,setSearch]=useState("");
    const [statusFilter,setStatusFilter]=useState("All");
    const [selectedStaff,setSelectedStaff]=useState(null);
    const [showViewModal,setShowViewModal]=useState(false);

    const totalStaff=staff.length;
    const activeStaff=staff.filter(item=>item.status==="Active").length;
    const pendingStaff=staff.filter(item=>item.status==="Pending").length;
    const inactiveStaff=staff.filter(item=>item.status==="Inactive").length;

    const filteredStaff=useMemo(()=>{
        return staff.filter(item=>{
            const searchText=search.toLowerCase();

            const matchesSearch=
                    item.name.toLowerCase().includes(searchText)||
                    item.id.toLowerCase().includes(searchText)||
                    item.email.toLowerCase().includes(searchText)||
                    item.phone.includes(searchText);

            const matchesStatus=
                    statusFilter==="All" ||
                    item.status===statusFilter;

            return matchesSearch && matchesStatus;
        });
    },[staff,search,statusFilter]);

    const handleView=(item)=>{
        setSelectedStaff(item);
        setShowViewModal(true);
    };

    // Approve, reject or change staff status
    const handleStatusChange=(id,newStatus)=>{
        setStaff(prev=>prev.map(item=>item.id===id ? {...item, status: newStatus}:item));

        if(selectedStaff?.id===id){
            setSelectedStaff(prev=>({
                ...prev,
                status:newStatus
            }));
        }
    };

    const handleReset=()=>{
        setSearch("");
        setStatusFilter("All");
    };
    return (
        <div className="hospital-staff">

            {/* Page Header */}
            <div className="hospital-staff-header">
                <div>
                    <span className="hospital-page-eyebrow">
                        HOSPITAL MANAGEMENT
                    </span>

                    <h2>Hospital Staff Management</h2>

                    <p>
                        Manage staff registrations, review applications
                        and monitor hospital staff accounts.
                    </p>
                </div>
            </div>

            {/* Statistics */}
            <div className="hospital-staff-stats">

                <div className="hospital-staff-stat-card">
                    <div className="hospital-staff-stat-icon red">
                        <i className="bi bi-people"></i>
                    </div>

                    <div>
                        <span>Total Staff</span>
                        <h3>{totalStaff}</h3>
                    </div>
                </div>

                <div className="hospital-staff-stat-card">
                    <div className="hospital-staff-stat-icon green">
                        <i className="bi bi-person-check"></i>
                    </div>

                    <div>
                        <span>Active Staff</span>
                        <h3>{activeStaff}</h3>
                    </div>
                </div>

                <div className="hospital-staff-stat-card">
                    <div className="hospital-staff-stat-icon orange">
                        <i className="bi bi-hourglass-split"></i>
                    </div>

                    <div>
                        <span>Pending Applications</span>
                        <h3>{pendingStaff}</h3>
                    </div>
                </div>

                <div className="hospital-staff-stat-card">
                    <div className="hospital-staff-stat-icon purple">
                        <i className="bi bi-person-x"></i>
                    </div>

                    <div>
                        <span>Inactive Staff</span>
                        <h3>{inactiveStaff}</h3>
                    </div>
                </div>

            </div>

            {/* Staff Table */}
            <div className="hospital-staff-table-panel">

                <div className="hospital-staff-table-heading">
                    <div>
                        <h4>Registered Hospital Staff</h4>
                        <p>
                            View staff information and manage registration
                            applications.
                        </p>
                    </div>

                    <span className="hospital-staff-count">
                        {filteredStaff.length} Staff Members
                    </span>
                </div>

                {/* Search and Filters */}
                <div className="hospital-staff-filters">

                    <div className="hospital-staff-search">
                        <i className="bi bi-search"></i>

                        <input
                            type="text"
                            placeholder="Search name, ID, email or phone..."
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

                    <button
                        type="button"
                        className="hospital-staff-reset-btn"
                        onClick={handleReset}
                    >
                        <i className="bi bi-arrow-counterclockwise"></i>
                        Reset
                    </button>

                </div>

                {/* Staff Table */}
                <div className="hospital-staff-table-wrapper">

                    <table className="hospital-staff-table">

                        <thead>
                            <tr>
                                <th>STAFF MEMBER</th>
                                <th>STAFF ID</th>
                                <th>QUALIFICATION</th>
                                <th>EXPERIENCE</th>
                                <th>STATUS</th>
                                <th>ACTIONS</th>
                            </tr>
                        </thead>

                        <tbody>
                            {filteredStaff.length > 0 ? (
                                filteredStaff.map(item => (
                                    <tr key={item.id}>

                                        <td>
                                            <div className="hospital-staff-person">

                                                <div className="hospital-staff-avatar">
                                                    {item.name.charAt(0)}
                                                </div>

                                                <div>
                                                    <strong>{item.name}</strong>
                                                    <span>{item.email}</span>
                                                </div>

                                            </div>
                                        </td>

                                        <td>
                                            <span className="hospital-staff-id">
                                                {item.id}
                                            </span>
                                        </td>

                                        <td>
                                            <span className="hospital-staff-qualification">
                                                {item.qualification}
                                            </span>
                                        </td>

                                        <td>{item.experience} Years</td>

                                        <td>
                                            <span
                                                className={`hospital-staff-status ${item.status.toLowerCase()}`}
                                            >
                                                {item.status}
                                            </span>
                                        </td>

                                        <td>
                                            <div className="hospital-staff-actions">

                                                <button
                                                    type="button"
                                                    className="view"
                                                    title="View Details"
                                                    onClick={() => handleView(item)}
                                                >
                                                    <i className="bi bi-eye"></i>
                                                </button>

                                                {item.status === "Pending" && (
                                                    <>
                                                        <button
                                                            type="button"
                                                            className="approve"
                                                            title="Approve Staff"
                                                            onClick={() =>
                                                                handleStatusChange(
                                                                    item.id,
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
                                                            onClick={() =>
                                                                handleStatusChange(
                                                                    item.id,
                                                                    "Inactive"
                                                                )
                                                            }
                                                        >
                                                            <i className="bi bi-x-lg"></i>
                                                        </button>
                                                    </>
                                                )}

                                                {item.status === "Active" && (
                                                    <button
                                                        type="button"
                                                        className="deactivate"
                                                        title="Deactivate Staff"
                                                        onClick={() =>
                                                            handleStatusChange(
                                                                item.id,
                                                                "Inactive"
                                                            )
                                                        }
                                                    >
                                                        <i className="bi bi-person-dash"></i>
                                                    </button>
                                                )}

                                                {item.status === "Inactive" && (
                                                    <button
                                                        type="button"
                                                        className="approve"
                                                        title="Activate Staff"
                                                        onClick={() =>
                                                            handleStatusChange(
                                                                item.id,
                                                                "Active"
                                                            )
                                                        }
                                                    >
                                                        <i className="bi bi-person-check"></i>
                                                    </button>
                                                )}

                                            </div>
                                        </td>

                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="6">
                                        <div className="hospital-staff-empty">
                                            <i className="bi bi-people"></i>
                                            <h5>No Staff Found</h5>
                                            <p>
                                                Try changing your search
                                                or filter criteria.
                                            </p>
                                        </div>
                                    </td>
                                </tr>
                            )}
                        </tbody>

                    </table>

                </div>

            </div>

            {/* View Staff Modal */}
            {showViewModal && selectedStaff && (
                <div
                    className="hospital-staff-modal-overlay"
                    onClick={() => setShowViewModal(false)}
                >
                    <div
                        className="hospital-staff-modal"
                        onClick={(e) => e.stopPropagation()}
                    >

                        <div className="hospital-staff-modal-header">
                            <div>
                                <span>STAFF INFORMATION</span>
                                <h4>Staff Details</h4>
                            </div>

                            <button
                                type="button"
                                onClick={() => setShowViewModal(false)}
                                aria-label="Close"
                            >
                                <i className="bi bi-x-lg"></i>
                            </button>
                        </div>

                        <div className="hospital-staff-detail-banner">

                            <div className="hospital-staff-avatar large">
                                {selectedStaff.name.charAt(0)}
                            </div>

                            <div>
                                <h4>{selectedStaff.name}</h4>
                                <p>Hospital Staff</p>

                                <span
                                    className={`hospital-staff-status ${selectedStaff.status.toLowerCase()}`}
                                >
                                    {selectedStaff.status}
                                </span>
                            </div>

                        </div>

                        <div className="hospital-staff-detail-grid">

                            <div>
                                <span>Staff ID</span>
                                <strong>{selectedStaff.id}</strong>
                            </div>

                            <div>
                                <span>Gender</span>
                                <strong>{selectedStaff.gender}</strong>
                            </div>

                            <div>
                                <span>Email Address</span>
                                <strong>{selectedStaff.email}</strong>
                            </div>

                            <div>
                                <span>Mobile Number</span>
                                <strong>{selectedStaff.phone}</strong>
                            </div>

                            <div>
                                <span>Qualification</span>
                                <strong>{selectedStaff.qualification}</strong>
                            </div>

                            <div>
                                <span>Experience</span>
                                <strong>{selectedStaff.experience} Years</strong>
                            </div>

                            <div>
                                <span>Address</span>
                                <strong>{selectedStaff.address}</strong>
                            </div>

                            <div>
                                <span>Joined Date</span>
                                <strong>{selectedStaff.joinedDate}</strong>
                            </div>

                        </div>

                        <div className="hospital-staff-modal-footer">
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
    );
}

export default HStaff
