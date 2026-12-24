import React, { useMemo, useState } from 'react'
import "./HReports.css"

function HReports() {
    const [period, setPeriod] = useState("This Month");
    const [reportType, setReportType] = useState("All Reports");
    const [search, setSearch] = useState("");

    const [reportData, setReportData] = useState([
        {
            id: "RPT001",
            title: "Appointment Report",
            category: "Appointments",
            description: "Appointment bookings and completion overview.",
            date: "2026-12-08",
            records: 248,
            status: "Available",
            icon: "bi-calendar-check"
        },
        {
            id: "RPT002",
            title: "Patient Registration Report",
            category: "Patients",
            description: "New patient registrations and patient activity.",
            date: "2026-12-07",
            records: 86,
            status: "Available",
            icon: "bi-person-heart"
        },
        {
            id: "RPT003",
            title: "Doctor Performance Report",
            category: "Doctors",
            description: "Doctor appointments and consultation summary.",
            date: "2026-12-06",
            records: 24,
            status: "Available",
            icon: "bi-person-badge"
        },
        {
            id: "RPT004",
            title: "Hospital Staff Report",
            category: "Staff",
            description: "Staff details and workforce overview.",
            date: "2026-12-05",
            records: 42,
            status: "Available",
            icon: "bi-people"
        },
        {
            id: "RPT005",
            title: "Revenue Report",
            category: "Finance",
            description: "Hospital income and billing summary.",
            date: "2026-12-04",
            records: 315,
            status: "Available",
            icon: "bi-currency-rupee"
        },
        {
            id: "RPT006",
            title: "Department Report",
            category: "Departments",
            description: "Department-wise hospital activity overview.",
            date: "2026-12-03",
            records: 8,
            status: "Available",
            icon: "bi-diagram-3"
        }
    ]);

    const summaryData = [
        { label: "Appointments", value: 248, change: "+12.5%", icon: "bi-calendar-check" },
        { label: "New Patients", value: 86, change: "+8.2%", icon: "bi-person-plus" },
        { label: "Doctor Consultations", value: 192, change: "+10.4%", icon: "bi-heart-pulse" },
        { label: "Hospital Revenue", value: "₹4.8L", change: "+15.3%", icon: "bi-currency-rupee" }
    ];

    const filteredReports = useMemo(() => {
        return reportData.filter((report) => {
            const searchMatch =
                report.title.toLowerCase().includes(search.toLowerCase()) ||
                report.category.toLowerCase().includes(search.toLowerCase()) ||
                report.id.toLowerCase().includes(search.toLowerCase());

            const categoryMatch =
                reportType === "All Reports" ||
                report.category === reportType;

            return searchMatch && categoryMatch;
        });
    }, [search, reportType]);

    const handleReset = () => {
        setSearch("");
        setReportType("All Reports");
        setPeriod("This Month");
    };

    const handleExport = (report) => {
        const csvContent = [
            ["Report ID", "Report Name", "Category", "Generated Date", "Records", "Status"],
            [
                report.id,
                report.title,
                report.category,
                report.date,
                report.records,
                report.status
            ]
        ]
            .map(row =>
                row.map(value => `"${String(value).replace(/"/g, '""')}"`).join(",")
            ).join("\n");

        const blob = new Blob([csvContent], {
            type: "text/csv;charset=utf-8;"
        });

        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");

        link.href = url;
        link.download = `${report.id}-${report.category}.csv`;
        document.body.appendChild(link);
        link.click();
        link.remove();

        URL.revokeObjectURL(url);
    };

    const handleExportAll = () => {
        const csvContent = [
            ["Report ID", "Report Name", "Category", "Generated Date", "Records", "Status"],
            ...filteredReports.map(report => [
                report.id,
                report.title,
                report.category,
                report.date,
                report.records,
                report.status
            ])
        ]
            .map(row =>
                row.map(value => `"${String(value).replace(/"/g, '""')}"`).join(",")
            ).join("\n");

        const blob = new Blob([csvContent], {
            type: "text/csv;charset=utf-8;"
        });

        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");

        link.href = url;
        link.download = "XIONS-Hospital-Reports.csv";
        document.body.appendChild(link);
        link.click();
        link.remove();

        URL.revokeObjectURL(url);
    };

    const formatDate = (date) => {
        return new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric"
        });
    };
    return (
        <div className="hospital-reports">

            {/* Page Header */}
            <div className="hospital-reports-header">
                <div>
                    <span className="hospital-reports-eyebrow">
                        HOSPITAL ANALYTICS
                    </span>
                    <h2>Reports & Analytics</h2>
                    <p>
                        Monitor hospital performance and access important
                        operational reports.
                    </p>
                </div>

                <div className="hospital-reports-header-icon">
                    <i className="bi bi-bar-chart-line"></i>
                </div>
            </div>

            {/* Summary Cards */}
            <div className="hospital-reports-summary">
                {summaryData.map((item, index) => (
                    <div
                        className="hospital-reports-summary-card"
                        key={item.label}
                        style={{ animationDelay: `${index * 0.1}s` }}
                    >
                        <div className="hospital-reports-summary-icon">
                            <i className={`bi ${item.icon}`}></i>
                        </div>

                        <div className="hospital-reports-summary-info">
                            <span>{item.label}</span>
                            <h3>{item.value}</h3>
                            <small>
                                <i className="bi bi-graph-up-arrow"></i>
                                {item.change} from previous period
                            </small>
                        </div>
                    </div>
                ))}
            </div>

            {/* Report Overview */}
            <div className="hospital-reports-overview">

                <div className="hospital-reports-section-header">
                    <div>
                        <h4>Report Overview</h4>
                        <p>Review your hospital's reporting activity.</p>
                    </div>

                    <select
                        value={period}
                        onChange={(e) => setPeriod(e.target.value)}
                    >
                        <option>This Month</option>
                        <option>Last Month</option>
                        <option>Last 3 Months</option>
                        <option>This Year</option>
                    </select>
                </div>

                <div className="hospital-reports-overview-grid">
                    <div className="hospital-reports-overview-item">
                        <span>Total Reports</span>
                        <h3>06</h3>
                        <small>Available report categories</small>
                    </div>

                    <div className="hospital-reports-overview-item">
                        <span>Total Appointments</span>
                        <h3>248</h3>
                        <small>Across all departments</small>
                    </div>

                    <div className="hospital-reports-overview-item">
                        <span>Registered Patients</span>
                        <h3>1,284</h3>
                        <small>Hospital patient records</small>
                    </div>

                    <div className="hospital-reports-overview-item">
                        <span>Active Doctors</span>
                        <h3>24</h3>
                        <small>Currently registered doctors</small>
                    </div>
                </div>

            </div>

            {/* Reports List */}
            <div className="hospital-reports-list">

                <div className="hospital-reports-section-header">
                    <div>
                        <h4>Available Reports</h4>
                        <p>View and export hospital reports.</p>
                    </div>

                    <button
                        type="button"
                        className="hospital-reports-export-all"
                        onClick={handleExportAll}
                    >
                        <i className="bi bi-download"></i>
                        Export All
                    </button>
                </div>

                {/* Filters */}
                <div className="hospital-reports-filters">

                    <div className="hospital-reports-search">
                        <i className="bi bi-search"></i>
                        <input
                            type="text"
                            placeholder="Search reports..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>

                    <select
                        value={reportType}
                        onChange={(e) => setReportType(e.target.value)}
                    >
                        <option>All Reports</option>
                        <option>Appointments</option>
                        <option>Patients</option>
                        <option>Doctors</option>
                        <option>Staff</option>
                        <option>Finance</option>
                        <option>Departments</option>
                    </select>

                    <button
                        type="button"
                        className="hospital-reports-reset"
                        onClick={handleReset}
                    >
                        <i className="bi bi-arrow-counterclockwise"></i>
                        Reset
                    </button>

                </div>

                {/* Reports Table */}
                <div className="hospital-reports-table-wrapper">
                    <table className="hospital-reports-table">
                        <thead>
                            <tr>
                                <th>Report</th>
                                <th>Category</th>
                                <th>Generated Date</th>
                                <th>Records</th>
                                <th>Status</th>
                                <th>Action</th>
                            </tr>
                        </thead>

                        <tbody>
                            {filteredReports.length > 0 ? (
                                filteredReports.map((report) => (
                                    <tr key={report.id}>
                                        <td>
                                            <div className="hospital-reports-report-info">
                                                <div className="hospital-reports-report-icon">
                                                    <i className={`bi ${report.icon}`}></i>
                                                </div>

                                                <div>
                                                    <strong>{report.title}</strong>
                                                    <span>{report.id}</span>
                                                    <small>{report.description}</small>
                                                </div>
                                            </div>
                                        </td>

                                        <td>
                                            <span className="hospital-reports-category">
                                                {report.category}
                                            </span>
                                        </td>

                                        <td>{formatDate(report.date)}</td>

                                        <td>
                                            <strong>{report.records}</strong>
                                        </td>

                                        <td>
                                            <span className="hospital-reports-status">
                                                <i className="bi bi-check-circle-fill"></i>
                                                {report.status}
                                            </span>
                                        </td>

                                        <td>
                                            <button
                                                type="button"
                                                className="hospital-reports-download"
                                                title="Download CSV"
                                                onClick={() => handleExport(report)}
                                            >
                                                <i className="bi bi-download"></i>
                                                Export
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="6">
                                        <div className="hospital-reports-empty">
                                            <i className="bi bi-file-earmark-x"></i>
                                            <h5>No reports found</h5>
                                            <p>Try changing your search or category filter.</p>
                                        </div>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                <div className="hospital-reports-footer">
                    <span>
                        Showing {filteredReports.length} of {reportData.length} reports
                    </span>
                </div>

            </div>

        </div>
    )
}

export default HReports
