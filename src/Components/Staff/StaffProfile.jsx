import React, { useRef, useState } from 'react'
import "./StaffProfile.css"

function StaffProfile() {
    const fileInputRef = useRef(null);
    const initialProfile = {
        fullName: "Anjali Menon",
        staffId: "STF1001",
        email: "anjali.menon@gmail.com",
        mobile: "9876543210",
        dateOfBirth: "1998-05-14",
        gender: "Female",
        address: "Kochi, Kerala, India",
        department: "Patient Services",
        joiningDate: "2024-06-10",
        employmentType: "Full Time",
        status: "Active",
        emergencyContact: "9876501234",
        emergencyRelation: "Father"
    };
    const [profile, setProfile] = useState(initialProfile);
    const [editData, setEditData] = useState(initialProfile);
    const [isEditing, setIsEditing] = useState(false);
    const [profileImage, setProfileImage] = useState(null);
    const [previewImage, setPreviewImage] = useState(null);

    const [passwordData, setPasswordData] = useState({
        currentPassword: "",
        newPassword: "",
        confirmPassword: ""
    });

    const [showPasswords, setShowPasswords] = useState({
        current: false,
        new: false,
        confirm: false
    });

    const [passwordMessage, setPasswordMessage] = useState("");

    const handleChange = (e) => {
        const { name, value } = e.target;
        setEditData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleEdit = () => {
        setEditData(profile);
        setIsEditing(true);
    };

    const handleSave = (e) => {
        e.preventDefault();
        setProfile(editData);
        setIsEditing(false);
        alert("Profile updated successfully!");
    };

    const handleCancel = () => {
        setEditData(profile);
        setIsEditing(false);
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];

        if (file) {
            if (!file.type.startsWith("image/")) {
                alert("Please select a valid image file.");
                return
            }
            if (file.size > 2 * 1024 * 1024) {
                alert("Image size should be less than 2MB.");
                return
            }
            setProfileImage(file);
            setPreviewImage(URL.createObjectURL(file));
        }
    };

    const handlePasswordChange = (e) => {
        const { name, value } = e.target;
        setPasswordData(prev => ({
            ...prev,
            [name]: value
        }));
        setPasswordMessage("");
    };

    // Toggle password visibility
    const togglePassword = (field) => {
        setShowPasswords(prev => ({
            ...prev,
            [field]: !prev[field]
        }));
    };

    // Change password
    const handlePasswordSubmit = (e) => {
        e.preventDefault();

        if (passwordData.newPassword.length < 8) {
            setPasswordMessage("New password must contain at least 8 characters.");
            return;
        }
        if (passwordData.newPassword !== passwordData.confirmPassword) {
            setPasswordMessage("New password and Confirm password do not match");
            return;
        }
        setPasswordMessage("Password details validated. Backend integration is required to update your password.");

        setPasswordData({
            currentPassword: "",
            newPassword: "",
            confirmPassword: ""
        });
    };
    return (
        <div className="staff-profile">

            {/* Page Header */}
            <div className="staff-profile-header">
                <div>
                    <span className="staff-profile-label">ACCOUNT SETTINGS</span>
                    <h2>My Profile</h2>
                    <p>Manage your personal information and professional details.</p>
                </div>

                <div className="staff-profile-header-icon">
                    <i className="bi bi-person-circle"></i>
                </div>
            </div>

            {/* Profile Overview */}
            <div className="staff-profile-overview">

                <div className="staff-profile-avatar-section">

                    <div className="staff-profile-avatar">
                        {previewImage ? (
                            <img src={previewImage} alt="Staff profile" />
                        ) : (
                            <i className="bi bi-person-fill"></i>
                        )}
                    </div>

                    <div className="staff-profile-avatar-info">
                        <h3>{profile.fullName}</h3>
                        <p>Hospital Staff</p>
                        <span className="staff-profile-id">
                            <i className="bi bi-person-badge"></i>
                            {profile.staffId}
                        </span>
                    </div>

                    <input
                        type="file"
                        accept="image/*"
                        ref={fileInputRef}
                        onChange={handleImageChange}
                        hidden
                    />

                    <button
                        type="button"
                        className="staff-profile-photo-btn"
                        onClick={() => fileInputRef.current.click()}
                    >
                        <i className="bi bi-camera"></i>
                        Change Photo
                    </button>

                </div>

                <div className="staff-profile-status">
                    <span className="staff-profile-status-dot"></span>
                    {profile.status}
                </div>

            </div>

            {/* Personal Information */}
            <div className="staff-profile-card">

                <div className="staff-profile-card-heading">
                    <div>
                        <span className="staff-profile-section-label">PERSONAL DETAILS</span>
                        <h4>Personal Information</h4>
                        <p>Update your basic contact and personal information.</p>
                    </div>

                    {!isEditing && (
                        <button
                            type="button"
                            className="staff-profile-edit-btn"
                            onClick={handleEdit}
                        >
                            <i className="bi bi-pencil-square"></i>
                            Edit Profile
                        </button>
                    )}
                </div>

                <form onSubmit={handleSave}>

                    <div className="staff-profile-form-grid">

                        <div className="staff-profile-field">
                            <label>Full Name</label>
                            <input
                                type="text"
                                name="fullName"
                                value={editData.fullName}
                                onChange={handleChange}
                                disabled={!isEditing}
                                required
                            />
                        </div>

                        <div className="staff-profile-field">
                            <label>Email Address</label>
                            <input
                                type="email"
                                name="email"
                                value={editData.email}
                                onChange={handleChange}
                                disabled={!isEditing}
                                required
                            />
                        </div>

                        <div className="staff-profile-field">
                            <label>Mobile Number</label>
                            <input
                                type="tel"
                                name="mobile"
                                value={editData.mobile}
                                onChange={handleChange}
                                pattern="[6-9][0-9]{9}"
                                maxLength="10"
                                disabled={!isEditing}
                                required
                            />
                        </div>

                        <div className="staff-profile-field">
                            <label>Date of Birth</label>
                            <input
                                type="date"
                                name="dateOfBirth"
                                value={editData.dateOfBirth}
                                onChange={handleChange}
                                disabled={!isEditing}
                            />
                        </div>

                        <div className="staff-profile-field">
                            <label>Gender</label>
                            <select
                                name="gender"
                                value={editData.gender}
                                onChange={handleChange}
                                disabled={!isEditing}
                            >
                                <option value="Male">Male</option>
                                <option value="Female">Female</option>
                                <option value="Other">Other</option>
                                <option value="Prefer not to say">Prefer not to say</option>
                            </select>
                        </div>

                        <div className="staff-profile-field">
                            <label>Address</label>
                            <input
                                type="text"
                                name="address"
                                value={editData.address}
                                onChange={handleChange}
                                disabled={!isEditing}
                            />
                        </div>

                        <div className="staff-profile-field full-width">
                            <label>Emergency Contact Number</label>
                            <input
                                type="tel"
                                name="emergencyContact"
                                value={editData.emergencyContact}
                                onChange={handleChange}
                                pattern="[6-9][0-9]{9}"
                                maxLength="10"
                                disabled={!isEditing}
                            />
                        </div>

                        <div className="staff-profile-field">
                            <label>Emergency Contact Relation</label>
                            <input
                                type="text"
                                name="emergencyRelation"
                                value={editData.emergencyRelation}
                                onChange={handleChange}
                                disabled={!isEditing}
                            />
                        </div>

                    </div>

                    {isEditing && (
                        <div className="staff-profile-form-actions">
                            <button type="button" onClick={handleCancel} className="staff-profile-cancel-btn">
                                Cancel
                            </button>

                            <button type="submit" className="staff-profile-save-btn">
                                <i className="bi bi-check2-circle"></i>
                                Save Changes
                            </button>
                        </div>
                    )}

                </form>

            </div>

            {/* Employment Information */}
            <div className="staff-profile-card">

                <div className="staff-profile-card-heading">
                    <div>
                        <span className="staff-profile-section-label">WORK DETAILS</span>
                        <h4>Employment Information</h4>
                        <p>Your hospital employment information.</p>
                    </div>
                </div>

                <div className="staff-profile-form-grid">

                    <div className="staff-profile-field">
                        <label>Staff ID</label>
                        <input type="text" value={profile.staffId} disabled />
                    </div>

                    <div className="staff-profile-field">
                        <label>Department</label>
                        <input type="text" value={profile.department} disabled />
                    </div>

                    <div className="staff-profile-field">
                        <label>Joining Date</label>
                        <input type="date" value={profile.joiningDate} disabled />
                    </div>

                    <div className="staff-profile-field">
                        <label>Employment Type</label>
                        <input type="text" value={profile.employmentType} disabled />
                    </div>

                </div>

            </div>

            {/* Change Password */}
            <div className="staff-profile-card">

                <div className="staff-profile-card-heading">
                    <div>
                        <span className="staff-profile-section-label">SECURITY</span>
                        <h4>Change Password</h4>
                        <p>Keep your account secure with a strong password.</p>
                    </div>

                    <div className="staff-profile-security-icon">
                        <i className="bi bi-shield-lock"></i>
                    </div>
                </div>

                <form onSubmit={handlePasswordSubmit}>

                    <div className="staff-profile-form-grid">

                        <div className="staff-profile-field">
                            <label>Current Password</label>
                            <div className="staff-profile-password">
                                <input
                                    type={showPasswords.current ? "text" : "password"}
                                    name="currentPassword"
                                    value={passwordData.currentPassword}
                                    onChange={handlePasswordChange}
                                    placeholder="Enter current password"
                                    required
                                />

                                <button type="button" onClick={() => togglePassword("current")}>
                                    <i className={`bi ${showPasswords.current ? "bi-eye-slash" : "bi-eye"}`}></i>
                                </button>
                            </div>
                        </div>

                        <div className="staff-profile-field">
                            <label>New Password</label>
                            <div className="staff-profile-password">
                                <input
                                    type={showPasswords.new ? "text" : "password"}
                                    name="newPassword"
                                    value={passwordData.newPassword}
                                    onChange={handlePasswordChange}
                                    placeholder="Enter new password"
                                    required
                                    minLength="8"
                                />

                                <button type="button" onClick={() => togglePassword("new")}>
                                    <i className={`bi ${showPasswords.new ? "bi-eye-slash" : "bi-eye"}`}></i>
                                </button>
                            </div>
                        </div>

                        <div className="staff-profile-field">
                            <label>Confirm New Password</label>
                            <div className="staff-profile-password">
                                <input
                                    type={showPasswords.confirm ? "text" : "password"}
                                    name="confirmPassword"
                                    value={passwordData.confirmPassword}
                                    onChange={handlePasswordChange}
                                    placeholder="Confirm new password"
                                    required
                                    minLength="8"
                                />

                                <button type="button" onClick={() => togglePassword("confirm")}>
                                    <i className={`bi ${showPasswords.confirm ? "bi-eye-slash" : "bi-eye"}`}></i>
                                </button>
                            </div>
                        </div>

                    </div>

                    {passwordMessage && (
                        <div className="staff-profile-password-message">
                            {passwordMessage}
                        </div>
                    )}

                    <div className="staff-profile-form-actions">
                        <button type="submit" className="staff-profile-save-btn">
                            <i className="bi bi-shield-check"></i>
                            Update Password
                        </button>
                    </div>

                </form>

            </div>

            <div className="staff-profile-footer">
                <i className="bi bi-shield-check"></i>
                Your profile information is protected by XIONS Healthcare.
            </div>

        </div>
    )
}

export default StaffProfile
