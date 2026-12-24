import React, { useMemo, useState } from 'react'
import "./HNotifications.css"

function HNotifications() {
    const [notifications, setNotifications] = useState([
        {
            id: "NTF001",
            title: "New Appointment Booked",
            message: "A new appointment has been booked by patient Arun Kumar with Dr. James Mathew.",
            type: "Appointment",
            date: "2026-12-09",
            time: "09:30 AM",
            read: false,
            icon: "bi-calendar-check"
        },
        {
            id: "NTF002",
            title: "Doctor Registration Request",
            message: "Dr. Anjali Menon has submitted a new doctor registration request.",
            type: "Doctor",
            date: "2026-12-09",
            time: "09:15 AM",
            read: false,
            icon: "bi-person-badge"
        },
        {
            id: "NTF003",
            title: "New Patient Registered",
            message: "A new patient, Meera Nair, has successfully registered with the hospital.",
            type: "Patient",
            date: "2026-12-08",
            time: "04:45 PM",
            read: true,
            icon: "bi-person-heart"
        },
        {
            id: "NTF004",
            title: "Staff Registration Request",
            message: "A new Hospital Staff registration request is waiting for your approval.",
            type: "Staff",
            date: "2026-12-08",
            time: "02:20 PM",
            read: false,
            icon: "bi-people"
        },
        {
            id: "NTF005",
            title: "Doctor Leave Request",
            message: "Dr. Rahul Menon has submitted a leave request for your approval.",
            type: "Leave",
            date: "2026-12-08",
            time: "11:10 AM",
            read: true,
            icon: "bi-calendar-x"
        },
        {
            id: "NTF006",
            title: "Appointment Cancelled",
            message: "Patient Vishnu Raj has cancelled an upcoming appointment.",
            type: "Appointment",
            date: "2026-12-07",
            time: "03:30 PM",
            read: true,
            icon: "bi-calendar-x"
        },
        {
            id: "NTF007",
            title: "Hospital Profile Updated",
            message: "Your hospital profile information was successfully updated.",
            type: "System",
            date: "2026-12-07",
            time: "10:00 AM",
            read: true,
            icon: "bi-hospital"
        },
        {
            id: "NTF008",
            title: "Doctor Registration Approved",
            message: "The registration request of Dr. Priya Nair has been approved.",
            type: "Doctor",
            date: "2026-12-06",
            time: "01:45 PM",
            read: false,
            icon: "bi-person-check"
        }
    ]);

    const [search, setSearch] = useState("");
    const [filterType, setFilterType] = useState("All");
    const [filterStatus, setFilterStatus] = useState("All");

    const totalNotifications = notifications.length;
    const unreadCount = notifications.filter(notification => !notification.read).length;
    const readCount = notifications.filter(notification => notification.read).length;

    const filteredNotifications = useMemo(() => {
        return notifications.filter(notification => {
            const searchMatch =
                notification.title.toLowerCase().includes(search.toLowerCase()) ||
                notification.message.toLowerCase().includes(search.toLowerCase()) ||
                notification.id.toLowerCase().includes(search.toLowerCase());

            const typeMatch =
                filterType === "All" ||
                notification.type === filterType;

            const statusMatch =
                filterStatus === "All" ||
                (filterStatus === "Unread" && !notification.read) ||
                (filterStatus === "Read" && notification.read)

            return searchMatch && typeMatch && statusMatch;
        })
    }, [notifications, search, filterType, filterStatus]);

    const handleMarkAsRead = (id) => {
        setNotifications(prev => prev.map(notification => notification.id === id ? { ...notification, read: true } : notification))
    };
    const handleMarkAllRead = () => {
        setNotifications(prev => prev.map(notification => ({
            ...notification,
            read: true
        })));
    };
    const handleDelete = (id) => {
        setNotifications(prev => prev.filter(notification => notification.id !== id));
    };
    const handleClearAll = () => {
        if (notifications.length === 0) return

        const confirmClear = window.confirm("Are you sure you want to delete all notifications?");
        if (confirmClear) {
            setNotifications([]);
        }
    };
    const handleReset = () => {
        setSearch("");
        setFilterType("All");
        setFilterStatus("All");
    };
    const formatDate = (date) => {
        return new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric"
        });
    };
    return (
        <div className="hospital-notifications">

            {/* Page Header */}

            <div className="hospital-notifications-header">

                <div>
                    <span className="hospital-notifications-eyebrow">
                        HOSPITAL COMMUNICATION
                    </span>

                    <h2>Notifications</h2>

                    <p>
                        Stay updated with hospital activities, registration
                        requests and important announcements.
                    </p>
                </div>

                <div className="hospital-notifications-header-icon">
                    <i className="bi bi-bell"></i>

                    {unreadCount > 0 && (
                        <span>{unreadCount}</span>
                    )}
                </div>

            </div>

            {/* Notification Statistics */}

            <div className="hospital-notifications-summary">

                <div className="hospital-notifications-summary-card">
                    <div className="hospital-notifications-summary-icon">
                        <i className="bi bi-bell"></i>
                    </div>

                    <div>
                        <span>Total Notifications</span>
                        <h3>{totalNotifications}</h3>
                    </div>
                </div>

                <div className="hospital-notifications-summary-card">
                    <div className="hospital-notifications-summary-icon unread">
                        <i className="bi bi-envelope"></i>
                    </div>

                    <div>
                        <span>Unread Notifications</span>
                        <h3>{unreadCount}</h3>
                    </div>
                </div>

                <div className="hospital-notifications-summary-card">
                    <div className="hospital-notifications-summary-icon read">
                        <i className="bi bi-envelope-check"></i>
                    </div>

                    <div>
                        <span>Read Notifications</span>
                        <h3>{readCount}</h3>
                    </div>
                </div>

            </div>

            {/* Notifications List */}

            <div className="hospital-notifications-list">

                {/* Section Header */}

                <div className="hospital-notifications-section-header">

                    <div>
                        <h4>All Notifications</h4>

                        <p>
                            Manage your hospital notifications and updates.
                        </p>
                    </div>

                    <div className="hospital-notifications-actions">

                        <button
                            type="button"
                            className="hospital-notifications-mark-all"
                            onClick={handleMarkAllRead}
                            disabled={unreadCount === 0}
                        >
                            <i className="bi bi-check2-all"></i>
                            Mark All as Read
                        </button>

                        <button
                            type="button"
                            className="hospital-notifications-clear"
                            onClick={handleClearAll}
                            disabled={totalNotifications === 0}
                        >
                            <i className="bi bi-trash3"></i>
                            Clear All
                        </button>

                    </div>

                </div>

                {/* Filters */}

                <div className="hospital-notifications-filters">

                    <div className="hospital-notifications-search">
                        <i className="bi bi-search"></i>

                        <input
                            type="text"
                            placeholder="Search notifications..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>

                    <select
                        value={filterType}
                        onChange={(e) => setFilterType(e.target.value)}
                    >
                        <option value="All">All Categories</option>
                        <option value="Appointment">Appointments</option>
                        <option value="Doctor">Doctors</option>
                        <option value="Staff">Hospital Staff</option>
                        <option value="Patient">Patients</option>
                        <option value="Leave">Leave Requests</option>
                        <option value="System">System</option>
                    </select>

                    <select
                        value={filterStatus}
                        onChange={(e) => setFilterStatus(e.target.value)}
                    >
                        <option value="All">All Status</option>
                        <option value="Unread">Unread</option>
                        <option value="Read">Read</option>
                    </select>

                    <button
                        type="button"
                        className="hospital-notifications-reset"
                        onClick={handleReset}
                    >
                        <i className="bi bi-arrow-counterclockwise"></i>
                        Reset
                    </button>

                </div>

                {/* Notification Items */}

                <div className="hospital-notifications-items">

                    {filteredNotifications.length > 0 ? (

                        filteredNotifications.map((notification, index) => (

                            <div
                                className={`hospital-notification-item ${notification.read ? "is-read" : "is-unread"
                                    }`}
                                key={notification.id}
                                style={{ animationDelay: `${index * 0.07}s` }}
                            >

                                <div className={`hospital-notification-icon ${notification.type.toLowerCase()}`}>
                                    <i className={`bi ${notification.icon}`}></i>
                                </div>

                                <div className="hospital-notification-content">

                                    <div className="hospital-notification-title-row">

                                        <h5>{notification.title}</h5>

                                        {!notification.read && (
                                            <span className="hospital-notification-unread-badge">
                                                New
                                            </span>
                                        )}

                                    </div>

                                    <p>{notification.message}</p>

                                    <div className="hospital-notification-meta">

                                        <span className="hospital-notification-category">
                                            {notification.type}
                                        </span>

                                        <span>
                                            <i className="bi bi-calendar3"></i>
                                            {formatDate(notification.date)}
                                        </span>

                                        <span>
                                            <i className="bi bi-clock"></i>
                                            {notification.time}
                                        </span>

                                    </div>

                                </div>

                                <div className="hospital-notification-item-actions">

                                    {!notification.read && (
                                        <button
                                            type="button"
                                            title="Mark as read"
                                            className="hospital-notification-read-btn"
                                            onClick={() => handleMarkAsRead(notification.id)}
                                        >
                                            <i className="bi bi-check2"></i>
                                        </button>
                                    )}

                                    <button
                                        type="button"
                                        title="Delete notification"
                                        className="hospital-notification-delete-btn"
                                        onClick={() => handleDelete(notification.id)}
                                    >
                                        <i className="bi bi-trash3"></i>
                                    </button>

                                </div>

                            </div>

                        ))

                    ) : (

                        <div className="hospital-notifications-empty">

                            <i className="bi bi-bell-slash"></i>

                            <h5>No Notifications Found</h5>

                            <p>
                                There are no notifications matching your search
                                or selected filters.
                            </p>

                            <button
                                type="button"
                                onClick={handleReset}
                            >
                                Clear Filters
                            </button>

                        </div>

                    )}

                </div>

                {/* Footer */}

                <div className="hospital-notifications-footer">

                    <span>
                        Showing {filteredNotifications.length} of {totalNotifications} notifications
                    </span>

                    <span>
                        {unreadCount} unread
                    </span>

                </div>

            </div>

        </div>
    )
}

export default HNotifications
