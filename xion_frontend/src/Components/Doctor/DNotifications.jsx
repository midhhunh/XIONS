import React, { useMemo, useState } from 'react'
import "./DNotifications.css"

function DNotifications() {
    const [notifications, setNotifications] = useState([
        {
            id: 1,
            title: "New Appointment Booked",
            message: "A new appointment has been booked by Arun Kumar for consultation.",
            type: "Appointment",
            date: "2026-12-08",
            time: "09:30 AM",
            read: false
        },
        {
            id: 2,
            title: "Appointment Reminder",
            message: "You have an upcoming appointment with Meera Nair at 11:00 AM.",
            type: "Appointment",
            date: "2026-12-08",
            time: "08:45 AM",
            read: false
        },
        {
            id: 3,
            title: "Leave Request Update",
            message: "Your medical leave request has been approved by the administrator.",
            type: "Leave",
            date: "2026-12-07",
            time: "04:20 PM",
            read: true
        },
        {
            id: 4,
            title: "New Patient Registered",
            message: "Rahul Menon has completed patient registration and is ready for consultation.",
            type: "Patient",
            date: "2026-12-07",
            time: "02:15 PM",
            read: false
        },
        {
            id: 5,
            title: "System Maintenance Notice",
            message: "Scheduled system maintenance will take place this Sunday.",
            type: "System",
            date: "2026-12-06",
            time: "10:00 AM",
            read: true
        },
        {
            id: 6,
            title: "Appointment Cancelled",
            message: "An appointment scheduled with Vishnu Raj has been cancelled.",
            type: "Appointment",
            date: "2026-12-06",
            time: "09:15 AM",
            read: true
        }
    ]);
    const [activeFilter, setActiveFilter] = useState("All");
    const [searchTerm, setSearchTerm] = useState("");

    const totalNotifications = notifications.length;
    const unreadNotifications = notifications.filter(item => !item.read).length;
    const readNotifications = notifications.filter(item => item.read).length;

    const filteredNotifications = useMemo(() => {
        return notifications.filter(item => {
            const matchesFilter =
                activeFilter === "All" ||
                (activeFilter === "Unread" && !item.read) ||
                (activeFilter === "Read" && item.read);

            const matchesSearch =
                item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                item.message.toLowerCase().includes(searchTerm.toLowerCase()) ||
                item.type.toLowerCase().includes(searchTerm.toLowerCase());

            return matchesFilter && matchesSearch;
        });
    }, [notifications, activeFilter, searchTerm]);

    const markAsRead = (id) => {
        setNotifications(prev => prev.map(item => item.id === id ? { ...item, read: true } : item));
    };
    const markAllAsRead = () => {
        setNotifications(prev => prev.map(item => ({ ...item, read: true })));
    };
    const deleteNotification = (id) => {
        setNotifications(prev => prev.filter(item => item.id !==id));
    };
    const clearAllNotifications = () => {
        if (window.confirm("Are you sure you want to clear all notifications?")) {
            setNotifications([]);
        }
    };
    const getIcon = (type) => {
        switch (type) {
            case "Appointment":
                return "bi-calendar-check";
            case "Patient":
                return "bi-person-plus";
            case "Leave":
                return "bi-calendar-x";
            case "System":
                return "bi-gear";
            default:
                return "bi-bell";
        }
    };
    return (
        <div className="doctor-notifications-page">

            {/* PAGE HEADER */}

            <div className="doctor-notifications-header">

                <div>
                    <span className="doctor-notifications-eyebrow">
                        STAY UPDATED
                    </span>

                    <h2>Notifications</h2>

                    <p>
                        Keep track of your appointments, patients and important updates.
                    </p>
                </div>

                <div className="doctor-notifications-header-actions">

                    <button
                        className="doctor-mark-all-btn"
                        onClick={markAllAsRead}
                        disabled={unreadNotifications === 0}
                    >
                        <i className="bi bi-check2-all"></i>
                        Mark all as read
                    </button>

                    <button
                        className="doctor-clear-all-btn"
                        onClick={clearAllNotifications}
                        disabled={totalNotifications === 0}
                    >
                        <i className="bi bi-trash3"></i>
                        Clear all
                    </button>

                </div>

            </div>


            {/* STATISTICS */}

            <div className="doctor-notification-stats">

                <div className="doctor-notification-stat-card">
                    <div className="doctor-notification-stat-icon total">
                        <i className="bi bi-bell"></i>
                    </div>

                    <div>
                        <span>Total Notifications</span>
                        <h3>{totalNotifications}</h3>
                    </div>
                </div>

                <div className="doctor-notification-stat-card">
                    <div className="doctor-notification-stat-icon unread">
                        <i className="bi bi-bell-fill"></i>
                    </div>

                    <div>
                        <span>Unread</span>
                        <h3>{unreadNotifications}</h3>
                    </div>
                </div>

                <div className="doctor-notification-stat-card">
                    <div className="doctor-notification-stat-icon read">
                        <i className="bi bi-envelope-open"></i>
                    </div>

                    <div>
                        <span>Read</span>
                        <h3>{readNotifications}</h3>
                    </div>
                </div>

            </div>


            {/* NOTIFICATION CONTENT */}

            <div className="doctor-notifications-container">

                <div className="doctor-notifications-toolbar">

                    <div className="doctor-notification-filters">

                        {["All", "Unread", "Read"].map(filter => (

                            <button
                                key={filter}
                                className={`doctor-notification-filter ${activeFilter === filter ? "active" : ""}`}
                                onClick={() => setActiveFilter(filter)}
                            >
                                {filter}

                                {filter === "Unread" && unreadNotifications > 0 && (
                                    <span className="doctor-filter-count">
                                        {unreadNotifications}
                                    </span>
                                )}

                            </button>

                        ))}

                    </div>


                    <div className="doctor-notification-search">

                        <i className="bi bi-search"></i>

                        <input
                            type="text"
                            placeholder="Search notifications..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />

                    </div>

                </div>


                {/* NOTIFICATION LIST */}

                <div className="doctor-notification-list">

                    {filteredNotifications.length > 0 ? (

                        filteredNotifications.map(item => (

                            <div
                                key={item.id}
                                className={`doctor-notification-item ${!item.read ? "unread" : ""}`}
                            >

                                <div className={`doctor-notification-icon ${item.type.toLowerCase()}`}>
                                    <i className={`bi ${getIcon(item.type)}`}></i>
                                </div>


                                <div className="doctor-notification-content">

                                    <div className="doctor-notification-title-row">

                                        <h5>{item.title}</h5>

                                        {!item.read && (
                                            <span className="doctor-unread-indicator">
                                                New
                                            </span>
                                        )}

                                    </div>

                                    <p>{item.message}</p>

                                    <div className="doctor-notification-meta">

                                        <span>
                                            <i className="bi bi-calendar3"></i>
                                            {item.date}
                                        </span>

                                        <span>
                                            <i className="bi bi-clock"></i>
                                            {item.time}
                                        </span>

                                        <span className="doctor-notification-category">
                                            {item.type}
                                        </span>

                                    </div>

                                </div>


                                <div className="doctor-notification-actions">

                                    {!item.read && (

                                        <button
                                            className="doctor-notification-read-btn"
                                            onClick={() => markAsRead(item.id)}
                                            title="Mark as read"
                                        >
                                            <i className="bi bi-check2"></i>
                                        </button>

                                    )}

                                    <button
                                        className="doctor-notification-delete-btn"
                                        onClick={() => deleteNotification(item.id)}
                                        title="Delete notification"
                                    >
                                        <i className="bi bi-trash3"></i>
                                    </button>

                                </div>

                            </div>

                        ))

                    ) : (

                        <div className="doctor-notification-empty">

                            <div>
                                <i className="bi bi-bell-slash"></i>
                            </div>

                            <h4>No notifications found</h4>

                            <p>
                                There are no notifications matching your search or filter.
                            </p>

                        </div>

                    )}

                </div>

            </div>

        </div>

    )
}

export default DNotifications
