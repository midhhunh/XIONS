import React, { useState } from 'react'
import "./Notifications.css"

function Notifications() {
    const [activeFilter, setActiveFilter] = useState("All");
    const [notifications, setNotifications] = useState([
        {
            id: 1,
            title: "Appointment Confirmed",
            message: "Your appointment with Dr. Sarah Johnson has been confirmed successfully.",
            category: "Appointment",
            date: "Dec 04, 2026",
            time: "09:30 AM",
            icon: "bi-calendar-check",
            color: "green",
            isRead: false
        },
        {
            id: 2,
            title: "Vaccination Reminder",
            message: "Your next vaccination is due on December 15, 2026. Please schedule your visit.",
            category: "Vaccination",
            date: "Dec 03, 2026",
            time: "10:00 AM",
            icon: "bi-capsule",
            color: "orange",
            isRead: false
        },
        {
            id: 3,
            title: "Medical Report Available",
            message: "Your latest laboratory test report is now available in your medical records.",
            category: "Medical Report",
            date: "Dec 02, 2026",
            time: "02:15 PM",
            icon: "bi-file-earmark-medical",
            color: "red",
            isRead: false
        },
        {
            id: 4,
            title: "Appointment Reminder",
            message: "This is a reminder for your upcoming appointment tomorrow at 11:00 AM.",
            category: "Appointment",
            date: "Dec 01, 2026",
            time: "09:00 AM",
            icon: "bi-clock-history",
            color: "blue",
            isRead: true
        },
        {
            id: 5,
            title: "Prescription Updated",
            message: "Your doctor has updated your prescription. Please check your prescriptions section.",
            category: "Prescription",
            date: "Nov 29, 2026",
            time: "04:30 PM",
            icon: "bi-prescription2",
            color: "purple",
            isRead: true
        },
        {
            id: 6,
            title: "Hospital Announcement",
            message: "XIONS Healthcare announces new specialist consultation services.",
            category: "Announcement",
            date: "Nov 27, 2026",
            time: "11:20 AM",
            icon: "bi-megaphone",
            color: "pink",
            isRead: true
        }
    ]);
    const unreadCount = notifications.filter((item) => !item.isRead).length;
    const readCount = notifications.filter((item) => item.isRead).length;

    const filteredNotifications = notifications.filter((item) => {
        if (activeFilter === "Unread") return !item.isRead;
        if (activeFilter === "Read") return item.isRead;
        return true;
    });

    const markAsRead = (id) => {
        setNotifications((prev) => prev.map((item) => item.id === id ? { ...item, isRead: true } : item));
    };

    const markAllAsRead = () => {
        setNotifications((prev) => prev.map((item) => ({
            ...item,
            isRead: true
        })));
    };

    const deleteNotifications = (id) => {
        setNotifications((prev) => prev.filter((item) => item.id !== id));
    }
    return (
        <div className="notifications-page">

            {/* Page Header */}
            <div className="notifications-header">

                <div>
                    <span className="notifications-eyebrow">
                        PATIENT CENTER
                    </span>

                    <h2>Notifications</h2>

                    <p>
                        Stay updated with your healthcare activities
                        and important reminders.
                    </p>
                </div>

                <div className="notification-header-icon">
                    <i className="bi bi-bell"></i>
                    {unreadCount > 0 && (
                        <span>{unreadCount}</span>
                    )}
                </div>

            </div>

            {/* Statistics */}
            <div className="notification-stats">

                <div className="notification-stat-card">
                    <div className="notification-stat-icon red">
                        <i className="bi bi-bell"></i>
                    </div>
                    <div>
                        <h3>{notifications.length}</h3>
                        <p>Total Notifications</p>
                    </div>
                </div>

                <div className="notification-stat-card">
                    <div className="notification-stat-icon orange">
                        <i className="bi bi-envelope"></i>
                    </div>
                    <div>
                        <h3>{unreadCount}</h3>
                        <p>Unread</p>
                    </div>
                </div>

                <div className="notification-stat-card">
                    <div className="notification-stat-icon green">
                        <i className="bi bi-envelope-open"></i>
                    </div>
                    <div>
                        <h3>{readCount}</h3>
                        <p>Read</p>
                    </div>
                </div>

            </div>

            {/* Notification List */}
            <div className="notifications-container">

                <div className="notifications-section-header">

                    <div>
                        <h4>Recent Notifications</h4>
                        <p>You have {unreadCount} unread notifications</p>
                    </div>

                    <button
                        className="mark-all-btn"
                        onClick={markAllAsRead}
                        disabled={unreadCount === 0}
                    >
                        <i className="bi bi-check2-all"></i>
                        Mark all as read
                    </button>

                </div>

                {/* Filters */}
                <div className="notification-filters">

                    {["All", "Unread", "Read"].map((filter) => (
                        <button
                            key={filter}
                            className={
                                activeFilter === filter
                                    ? "notification-filter active"
                                    : "notification-filter"
                            }
                            onClick={() => setActiveFilter(filter)}
                        >
                            {filter}

                            {filter === "Unread" && (
                                <span>{unreadCount}</span>
                            )}

                            {filter === "All" && (
                                <span>{notifications.length}</span>
                            )}
                        </button>
                    ))}

                </div>

                {/* Notification Cards */}
                <div className="notification-list">

                    {filteredNotifications.length > 0 ? (

                        filteredNotifications.map((item) => (

                            <div
                                className={`notification-card ${!item.isRead ? "unread" : ""
                                    }`}
                                key={item.id}
                            >

                                <div className={`notification-icon ${item.color}`}>
                                    <i className={`bi ${item.icon}`}></i>
                                </div>

                                <div className="notification-content">

                                    <div className="notification-title-row">

                                        <h5>{item.title}</h5>

                                        {!item.isRead && (
                                            <span className="notification-new">
                                                New
                                            </span>
                                        )}

                                    </div>

                                    <p>{item.message}</p>

                                    <div className="notification-meta">

                                        <span>
                                            <i className="bi bi-tag"></i>
                                            {item.category}
                                        </span>

                                        <span>
                                            <i className="bi bi-calendar3"></i>
                                            {item.date}
                                        </span>

                                        <span>
                                            <i className="bi bi-clock"></i>
                                            {item.time}
                                        </span>

                                    </div>

                                </div>

                                <div className="notification-actions">

                                    {!item.isRead && (
                                        <button
                                            className="notification-read-btn"
                                            onClick={() => markAsRead(item.id)}
                                            title="Mark as read"
                                        >
                                            <i className="bi bi-check2"></i>
                                        </button>
                                    )}

                                    <button
                                        className="notification-delete-btn"
                                        onClick={() => deleteNotifications(item.id)}
                                        title="Delete notification"
                                    >
                                        <i className="bi bi-trash3"></i>
                                    </button>

                                </div>

                            </div>

                        ))

                    ) : (

                        <div className="notification-empty">

                            <div>
                                <i className="bi bi-bell-slash"></i>
                            </div>

                            <h4>No Notifications Found</h4>

                            <p>
                                There are no {activeFilter.toLowerCase()}
                                {" "}notifications at the moment.
                            </p>

                        </div>

                    )}

                </div>

            </div>

        </div>
    )
}

export default Notifications
