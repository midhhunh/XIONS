import React, { useState } from 'react'
import "./StaffNotifications.css"

function StaffNotifications() {
    const [notifications, setNotifications] = useState([
        {
            id: 1,
            title: "New Patient Registered",
            message: "A new patient, Arun Kumar, has been successfully registered.",
            category: "Patient",
            date: "2026-12-09",
            time: "09:15 AM",
            read: false
        },
        {
            id: 2,
            title: "Appointment Confirmed",
            message: "Appointment APT2001 for Meera Nair has been confirmed.",
            category: "Appointment",
            date: "2026-12-09",
            time: "09:45 AM",
            read: false
        },
        {
            id: 3,
            title: "Doctor Schedule Updated",
            message: "Dr. James Mathew's consultation schedule has been updated.",
            category: "Schedule",
            date: "2026-12-08",
            time: "11:30 AM",
            read: true
        },
        {
            id: 4,
            title: "Appointment Cancelled",
            message: "Appointment APT2005 for Vishnu Raj has been cancelled.",
            category: "Appointment",
            date: "2026-12-08",
            time: "01:20 PM",
            read: false
        },
        {
            id: 5,
            title: "Patient Details Updated",
            message: "Patient PAT1003 profile information has been updated.",
            category: "Patient",
            date: "2026-12-07",
            time: "10:10 AM",
            read: true
        },
        {
            id: 6,
            title: "Hospital Announcement",
            message: "Please ensure all patient registration details are verified.",
            category: "System",
            date: "2026-12-07",
            time: "02:00 PM",
            read: false
        },
        {
            id: 7,
            title: "Doctor Unavailable",
            message: "Dr. John Varghese is currently unavailable for consultations.",
            category: "Schedule",
            date: "2026-12-06",
            time: "09:30 AM",
            read: true
        },
        {
            id: 8,
            title: "Registration Completed",
            message: "Patient Divya Mohan has been successfully registered.",
            category: "Patient",
            date: "2026-12-06",
            time: "04:15 PM",
            read: true
        }
    ]);
    const [search, setSearch] = useState("");
    const [categoryFilter, setCategoryFilter] = useState("All");
    const [readFilter, setReadFilter] = useState("All");

    const totalNotifications = notifications.length;
    const unreadNotifications = notifications.filter(item => !item.read).length;
    const readNotifications = notifications.filter(item => item.read).length;

    const filteredNotifications = notifications.filter(item => {
        const searchMatch =
            item.title.toLowerCase().includes(search.toLowerCase()) ||
            item.message.toLowerCase().includes(search.toLowerCase()) ||
            item.category.toLowerCase().includes(search.toLowerCase());

        const categoryMatch =
            categoryFilter === "All" || item.category === categoryFilter;

        const readMatch =
            readFilter === "All" || (readFilter === "Read" && item.read) || (readFilter === "Unread" && !item.read);

        return searchMatch && categoryMatch && readMatch;
    });

    const handleMarkRead = (id) => {
        setNotifications(prev => prev.map(item => item.id === id ? { ...item, read: true } : item));
    };

    const handleMarkAllRead = () => {
        setNotifications(prev => prev.map(item => ({
            ...item,
            read: true
        })));
    };

    // Delete individual notification
    const handleDelete = (id) => {
        setNotifications(prev => prev.filter(item => item.id !== id));
    };

    const handleClearAll = () => {
        if (notifications.length === 0) return

        const confirmDelete = window.confirm("Are you sure you want to clear all notifications?")

        if (confirmDelete) {
            setNotifications([]);
        }
    };

    const handleReset = () => {
        setSearch("");
        setCategoryFilter("All");
        setReadFilter("All");
    };

    const formatDate = (date) => {
        return new Date(date).toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric"
        });
    };

    // Category icon
    const getCategoryIcon = (category) => {
        switch (category) {
            case "Patient":
                return "bi-person-heart"

            case "Appointment":
                return "bi-calendar-check"

            case "Schedule":
                return "bi-calendar-week"

            case "System":
                return "bi-info-circle"

            default:
                return "bi-bell"
        }
    };
    return (
        <div className="staff-notifications">

            {/* Page Header */}
            <div className="staff-notifications-header">

                <div>
                    <span className="staff-notifications-label">
                        COMMUNICATION CENTER
                    </span>

                    <h2>Notifications</h2>

                    <p>
                        Stay updated with patient registrations,
                        appointments and hospital activities.
                    </p>
                </div>

                <div className="staff-notifications-header-icon">
                    <i className="bi bi-bell-fill"></i>

                    {unreadNotifications > 0 && (
                        <span className="staff-notifications-header-badge">
                            {unreadNotifications}
                        </span>
                    )}
                </div>

            </div>

            {/* Statistics */}
            <div className="staff-notifications-stats">

                <div className="staff-notifications-stat-card">
                    <div className="staff-notifications-stat-icon total">
                        <i className="bi bi-bell"></i>
                    </div>

                    <div>
                        <h3>{totalNotifications}</h3>
                        <p>Total Notifications</p>
                    </div>
                </div>

                <div className="staff-notifications-stat-card">
                    <div className="staff-notifications-stat-icon unread">
                        <i className="bi bi-envelope"></i>
                    </div>

                    <div>
                        <h3>{unreadNotifications}</h3>
                        <p>Unread Notifications</p>
                    </div>
                </div>

                <div className="staff-notifications-stat-card">
                    <div className="staff-notifications-stat-icon read">
                        <i className="bi bi-envelope-check"></i>
                    </div>

                    <div>
                        <h3>{readNotifications}</h3>
                        <p>Read Notifications</p>
                    </div>
                </div>

            </div>

            {/* Notification Actions */}
            <div className="staff-notifications-toolbar">

                <div className="staff-notifications-toolbar-info">
                    <h4>All Notifications</h4>
                    <p>Manage your recent hospital updates.</p>
                </div>

                <div className="staff-notifications-actions">

                    <button
                        type="button"
                        className="staff-notifications-mark-all"
                        onClick={handleMarkAllRead}
                        disabled={unreadNotifications === 0}
                    >
                        <i className="bi bi-check2-all"></i>
                        Mark All as Read
                    </button>

                    <button
                        type="button"
                        className="staff-notifications-clear"
                        onClick={handleClearAll}
                        disabled={totalNotifications === 0}
                    >
                        <i className="bi bi-trash3"></i>
                        Clear All
                    </button>

                </div>

            </div>

            {/* Filters */}
            <div className="staff-notifications-filter-card">

                <div className="staff-notifications-filter-grid">

                    <div className="staff-notifications-search">
                        <i className="bi bi-search"></i>

                        <input
                            type="text"
                            placeholder="Search notifications..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>

                    <select
                        value={categoryFilter}
                        onChange={(e) => setCategoryFilter(e.target.value)}
                    >
                        <option value="All">All Categories</option>
                        <option value="Patient">Patient</option>
                        <option value="Appointment">Appointment</option>
                        <option value="Schedule">Schedule</option>
                        <option value="System">System</option>
                    </select>

                    <select
                        value={readFilter}
                        onChange={(e) => setReadFilter(e.target.value)}
                    >
                        <option value="All">All Notifications</option>
                        <option value="Unread">Unread</option>
                        <option value="Read">Read</option>
                    </select>

                    <button
                        type="button"
                        className="staff-notifications-reset"
                        onClick={handleReset}
                    >
                        <i className="bi bi-arrow-counterclockwise"></i>
                        Reset
                    </button>

                </div>

            </div>

            {/* Notification List */}
            <div className="staff-notifications-list-card">

                <div className="staff-notifications-list-heading">
                    <div>
                        <h4>Recent Updates</h4>
                        <span>
                            Showing {filteredNotifications.length} of {totalNotifications} notifications
                        </span>
                    </div>
                </div>

                <div className="staff-notifications-list">

                    {filteredNotifications.length > 0 ? (

                        filteredNotifications.map(item => (

                            <div
                                className={`staff-notification-item ${!item.read ? "unread" : ""}`}
                                key={item.id}
                            >

                                <div className={`staff-notification-icon ${item.category.toLowerCase()}`}>
                                    <i className={`bi ${getCategoryIcon(item.category)}`}></i>
                                </div>

                                <div className="staff-notification-content">

                                    <div className="staff-notification-title-row">

                                        <h5>{item.title}</h5>

                                        {!item.read && (
                                            <span className="staff-notification-unread-badge">
                                                New
                                            </span>
                                        )}

                                    </div>

                                    <p>{item.message}</p>

                                    <div className="staff-notification-meta">

                                        <span className={`staff-notification-category ${item.category.toLowerCase()}`}>
                                            {item.category}
                                        </span>

                                        <span>
                                            <i className="bi bi-calendar3"></i>
                                            {formatDate(item.date)}
                                        </span>

                                        <span>
                                            <i className="bi bi-clock"></i>
                                            {item.time}
                                        </span>

                                    </div>

                                </div>

                                <div className="staff-notification-actions">

                                    {!item.read && (
                                        <button
                                            type="button"
                                            className="staff-notification-read-btn"
                                            onClick={() => handleMarkRead(item.id)}
                                            title="Mark as read"
                                        >
                                            <i className="bi bi-check2"></i>
                                        </button>
                                    )}

                                    <button
                                        type="button"
                                        className="staff-notification-delete-btn"
                                        onClick={() => handleDelete(item.id)}
                                        title="Delete notification"
                                    >
                                        <i className="bi bi-trash3"></i>
                                    </button>

                                </div>

                            </div>

                        ))

                    ) : (

                        <div className="staff-notifications-empty">

                            <div>
                                <i className="bi bi-bell-slash"></i>
                            </div>

                            <h5>No Notifications Found</h5>

                            <p>
                                There are no notifications matching your search or filters.
                            </p>

                            <button
                                type="button"
                                onClick={handleReset}
                            >
                                Reset Filters
                            </button>

                        </div>

                    )}

                </div>

                <div className="staff-notifications-footer">
                    <i className="bi bi-shield-check"></i>
                    You are viewing your hospital notification center.
                </div>

            </div>

        </div>
    )
}

export default StaffNotifications
