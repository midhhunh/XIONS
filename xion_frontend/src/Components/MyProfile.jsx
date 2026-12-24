import React, { useRef, useState } from 'react'
import "./MyProfile.css"

function MyProfile() {
    const fileInputRef = useRef(null);

    const [profile, setProfile] = useState({
        fullName: "Alex Johnson",
        patientId: "PAT-2026-001",
        dob: "1998-06-15",
        gender: "Male",
        bloodGroup: "O+",
        email: "alexjohnson@gmail.com",
        mobile: "9876543210",
        country: "India",
        state: "Kerala",
        city: "Kochi",
        address: "Marine Drive, Kochi, Kerala",
        emergencyName: "Michael Johnson",
        emergencyMobile: "9876501234",
        relationship: "Father"
    });
    const [editData, setEditData] = useState(profile);
    const [profileImage, setProfileImage] = useState(null);

    const [showEditModal, setShowEditModal] = useState(false);
    const [showPasswordModal, setShowPasswordModal] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    const [passwordData, setPasswordData] = useState({
        currentPassword: "",
        newPassword: "",
        confirmPassword: ""
    });
    const [successMessage, setSuccessMessage] = useState("");

    const openEditModal = () => {
        setEditData({ ...profile });
        setShowEditModal(true);
    }

    const handleEditChange = (e) => {
        const { name, value } = e.target;
        setEditData((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    const saveProfile = (e) => {
        e.preventDefault();
        setProfile({ ...editData });
        setShowEditModal(false);
        showSuccess("Profile updated successfully");
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];

        if (file) {
            if (!file.type.startsWith("image/")) {
                alert("Please select a valid image");
                return;
            }
            if (file.size > 5 * 1024 * 1024) {
                alert("Image size should be less than 5 MB");
                return;
            }

            const imageUrl = URL.createObjectURL(file);
            setProfileImage(imageUrl);
            showSuccess("Profile photo updated successfully");
        }
    };

    //password input changes
    const handlePasswordChange = (e) => {
        const { name, value } = e.target;
        setPasswordData((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    const handlePasswordSubmit = (e) => {
        e.preventDefault();
        if (passwordData.newPassword.length < 8) {
            alert("New password must contain at least 8 characters");
            return;
        }
        if (passwordData.newPassword !== passwordData.confirmPassword) {
            alert("New password and confirm password do not match");
            return;
        }
        setShowPasswordModal(false);
        setPasswordData({
            currentPassword: "",
            newPassword: "",
            confirmPassword: ""
        });
        showSuccess("Password form completed successfully");
    };
    const showSuccess = (message) => {
        setSuccessMessage(message);

        setTimeout(() => {
            setSuccessMessage("");
        }, 3000);
    };

    const InfoItem = ({ icon, label, value }) => (
        <div className="profile-info-item">
            <div className="profile-info-icon">
                <i className={`bi ${icon}`}></i>
            </div>
            <div className="profile-info-content">
                <span>{label}</span>
                <strong>{value || "Not provided"}</strong>
            </div>
        </div>
    );
    return (
        <div className="my-profile-page">

            {/* SUCCESS MESSAGE */}
            {successMessage && (
                <div className="profile-success-message">
                    <i className="bi bi-check-circle-fill"></i>
                    {successMessage}
                </div>
            )}

            {/* PAGE HEADER */}
            <div className="profile-page-header">

                <div>
                    <span className="profile-eyebrow">
                        PATIENT ACCOUNT
                    </span>

                    <h2>My Profile</h2>

                    <p>
                        Manage your personal information and account settings.
                    </p>
                </div>

                <div className="profile-header-icon">
                    <i className="bi bi-person-circle"></i>
                </div>

            </div>

            {/* PROFILE OVERVIEW */}
            <div className="profile-overview-card">

                <div className="profile-overview-content">

                    <div className="profile-avatar-wrapper">

                        {profileImage ? (
                            <img
                                src={profileImage}
                                alt="Patient profile"
                                className="profile-avatar-image"
                            />
                        ) : (
                            <div className="profile-avatar-placeholder">
                                <i className="bi bi-person-fill"></i>
                            </div>
                        )}

                        <button
                            type="button"
                            className="profile-photo-edit"
                            title="Change profile photo"
                            onClick={() => fileInputRef.current.click()}
                        >
                            <i className="bi bi-camera-fill"></i>
                        </button>

                        <input
                            type="file"
                            ref={fileInputRef}
                            accept="image/*"
                            hidden
                            onChange={handleImageChange}
                        />

                    </div>

                    <div className="profile-overview-details">

                        <span className="profile-member-label">
                            REGISTERED PATIENT
                        </span>

                        <h3>{profile.fullName}</h3>

                        <div className="profile-overview-meta">

                            <span>
                                <i className="bi bi-person-badge"></i>
                                {profile.patientId}
                            </span>

                            <span className="profile-active-status">
                                <i className="bi bi-check-circle-fill"></i>
                                Active Patient
                            </span>

                        </div>

                    </div>

                </div>

                <button
                    className="profile-edit-btn"
                    onClick={openEditModal}
                >
                    <i className="bi bi-pencil-square"></i>
                    Edit Profile
                </button>

            </div>

            {/* PERSONAL INFORMATION */}
            <div className="profile-section-card">

                <div className="profile-section-header">

                    <div className="profile-section-title">
                        <div className="profile-section-heading-icon">
                            <i className="bi bi-person-vcard"></i>
                        </div>

                        <div>
                            <h4>Personal Information</h4>
                            <p>Your basic personal details</p>
                        </div>
                    </div>

                    <button
                        className="profile-section-edit"
                        onClick={openEditModal}
                    >
                        <i className="bi bi-pencil"></i>
                        Edit
                    </button>

                </div>

                <div className="profile-info-grid">

                    <InfoItem
                        icon="bi-person"
                        label="Full Name"
                        value={profile.fullName}
                    />

                    <InfoItem
                        icon="bi-calendar3"
                        label="Date of Birth"
                        value={profile.dob}
                    />

                    <InfoItem
                        icon="bi-gender-ambiguous"
                        label="Gender"
                        value={profile.gender}
                    />

                    <InfoItem
                        icon="bi-droplet"
                        label="Blood Group"
                        value={profile.bloodGroup}
                    />

                </div>

            </div>

            {/* CONTACT INFORMATION */}
            <div className="profile-section-card">

                <div className="profile-section-header">

                    <div className="profile-section-title">
                        <div className="profile-section-heading-icon">
                            <i className="bi bi-telephone"></i>
                        </div>

                        <div>
                            <h4>Contact Information</h4>
                            <p>Your registered contact details</p>
                        </div>
                    </div>

                    <button
                        className="profile-section-edit"
                        onClick={openEditModal}
                    >
                        <i className="bi bi-pencil"></i>
                        Edit
                    </button>

                </div>

                <div className="profile-info-grid">

                    <InfoItem
                        icon="bi-envelope"
                        label="Email Address"
                        value={profile.email}
                    />

                    <InfoItem
                        icon="bi-phone"
                        label="Mobile Number"
                        value={profile.mobile}
                    />

                </div>

            </div>

            {/* ADDRESS INFORMATION */}
            <div className="profile-section-card">

                <div className="profile-section-header">

                    <div className="profile-section-title">
                        <div className="profile-section-heading-icon">
                            <i className="bi bi-geo-alt"></i>
                        </div>

                        <div>
                            <h4>Address Information</h4>
                            <p>Your residential address</p>
                        </div>
                    </div>

                    <button
                        className="profile-section-edit"
                        onClick={openEditModal}
                    >
                        <i className="bi bi-pencil"></i>
                        Edit
                    </button>

                </div>

                <div className="profile-info-grid">

                    <InfoItem
                        icon="bi-globe"
                        label="Country"
                        value={profile.country}
                    />

                    <InfoItem
                        icon="bi-map"
                        label="State"
                        value={profile.state}
                    />

                    <InfoItem
                        icon="bi-buildings"
                        label="City"
                        value={profile.city}
                    />

                    <InfoItem
                        icon="bi-house"
                        label="Full Address"
                        value={profile.address}
                    />

                </div>

            </div>

            {/* EMERGENCY CONTACT */}
            <div className="profile-section-card">

                <div className="profile-section-header">

                    <div className="profile-section-title">
                        <div className="profile-section-heading-icon emergency">
                            <i className="bi bi-heart-pulse"></i>
                        </div>

                        <div>
                            <h4>Emergency Contact</h4>
                            <p>Person to contact during emergencies</p>
                        </div>
                    </div>

                    <button
                        className="profile-section-edit"
                        onClick={openEditModal}
                    >
                        <i className="bi bi-pencil"></i>
                        Edit
                    </button>

                </div>

                <div className="profile-info-grid">

                    <InfoItem
                        icon="bi-person"
                        label="Contact Name"
                        value={profile.emergencyName}
                    />

                    <InfoItem
                        icon="bi-telephone"
                        label="Contact Number"
                        value={profile.emergencyMobile}
                    />

                    <InfoItem
                        icon="bi-people"
                        label="Relationship"
                        value={profile.relationship}
                    />

                </div>

            </div>

            {/* ACCOUNT SECURITY */}
            <div className="profile-security-card">

                <div className="profile-security-content">

                    <div className="profile-security-icon">
                        <i className="bi bi-shield-lock"></i>
                    </div>

                    <div>
                        <h4>Account Security</h4>
                        <p>
                            Keep your account secure by updating your password
                            regularly.
                        </p>
                    </div>

                </div>

                <button
                    className="profile-password-btn"
                    onClick={() => setShowPasswordModal(true)}
                >
                    <i className="bi bi-key"></i>
                    Change Password
                </button>

            </div>

            {/* EDIT PROFILE MODAL */}
            {showEditModal && (

                <div
                    className="profile-modal-overlay"
                    onClick={() => setShowEditModal(false)}
                >

                    <div
                        className="profile-modal"
                        onClick={(e) => e.stopPropagation()}
                    >

                        <div className="profile-modal-header">

                            <div>
                                <h4>Edit Profile</h4>
                                <p>Update your personal information</p>
                            </div>

                            <button
                                type="button"
                                onClick={() => setShowEditModal(false)}
                            >
                                <i className="bi bi-x-lg"></i>
                            </button>

                        </div>

                        <form
                            onSubmit={saveProfile}
                            className="profile-modal-form"
                        >

                            <div className="profile-modal-grid">

                                <div className="profile-form-group">
                                    <label>Full Name</label>
                                    <input
                                        type="text"
                                        name="fullName"
                                        value={editData.fullName}
                                        onChange={handleEditChange}
                                        required
                                    />
                                </div>

                                <div className="profile-form-group">
                                    <label>Date of Birth</label>
                                    <input
                                        type="date"
                                        name="dob"
                                        value={editData.dob}
                                        onChange={handleEditChange}
                                        required
                                    />
                                </div>

                                <div className="profile-form-group">
                                    <label>Gender</label>
                                    <select
                                        name="gender"
                                        value={editData.gender}
                                        onChange={handleEditChange}
                                    >
                                        <option value="">Select Gender</option>
                                        <option value="Male">Male</option>
                                        <option value="Female">Female</option>
                                        <option value="Other">Other</option>
                                    </select>
                                </div>

                                <div className="profile-form-group">
                                    <label>Blood Group</label>
                                    <select
                                        name="bloodGroup"
                                        value={editData.bloodGroup}
                                        onChange={handleEditChange}
                                    >
                                        <option value="">Select Blood Group</option>
                                        <option value="A+">A+</option>
                                        <option value="A-">A-</option>
                                        <option value="B+">B+</option>
                                        <option value="B-">B-</option>
                                        <option value="AB+">AB+</option>
                                        <option value="AB-">AB-</option>
                                        <option value="O+">O+</option>
                                        <option value="O-">O-</option>
                                    </select>
                                </div>

                                <div className="profile-form-group">
                                    <label>Email Address</label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={editData.email}
                                        onChange={handleEditChange}
                                        required
                                    />
                                </div>

                                <div className="profile-form-group">
                                    <label>Mobile Number</label>
                                    <input
                                        type="tel"
                                        name="mobile"
                                        value={editData.mobile}
                                        onChange={handleEditChange}
                                        pattern="[6-9][0-9]{9}"
                                        maxLength="10"
                                        required
                                    />
                                </div>

                                <div className="profile-form-group">
                                    <label>Country</label>
                                    <input
                                        type="text"
                                        name="country"
                                        value={editData.country}
                                        onChange={handleEditChange}
                                        required
                                    />
                                </div>

                                <div className="profile-form-group">
                                    <label>State</label>
                                    <input
                                        type="text"
                                        name="state"
                                        value={editData.state}
                                        onChange={handleEditChange}
                                        required
                                    />
                                </div>

                                <div className="profile-form-group">
                                    <label>City</label>
                                    <input
                                        type="text"
                                        name="city"
                                        value={editData.city}
                                        onChange={handleEditChange}
                                        required
                                    />
                                </div>

                                <div className="profile-form-group">
                                    <label>Emergency Contact Name</label>
                                    <input
                                        type="text"
                                        name="emergencyName"
                                        value={editData.emergencyName}
                                        onChange={handleEditChange}
                                    />
                                </div>

                                <div className="profile-form-group">
                                    <label>Emergency Contact Number</label>
                                    <input
                                        type="tel"
                                        name="emergencyMobile"
                                        value={editData.emergencyMobile}
                                        onChange={handleEditChange}
                                        pattern="[6-9][0-9]{9}"
                                        maxLength="10"
                                    />
                                </div>

                                <div className="profile-form-group">
                                    <label>Relationship</label>
                                    <select
                                        name="relationship"
                                        value={editData.relationship}
                                        onChange={handleEditChange}
                                    >
                                        <option value="">Select Relationship</option>
                                        <option value="Father">Father</option>
                                        <option value="Mother">Mother</option>
                                        <option value="Spouse">Spouse</option>
                                        <option value="Brother">Brother</option>
                                        <option value="Sister">Sister</option>
                                        <option value="Friend">Friend</option>
                                        <option value="Other">Other</option>
                                    </select>
                                </div>

                                <div className="profile-form-group full">
                                    <label>Residential Address</label>
                                    <textarea
                                        name="address"
                                        value={editData.address}
                                        onChange={handleEditChange}
                                        rows="3"
                                        required
                                    ></textarea>
                                </div>

                            </div>

                            <div className="profile-modal-actions">

                                <button
                                    type="button"
                                    className="profile-modal-cancel"
                                    onClick={() => setShowEditModal(false)}
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    className="profile-modal-save"
                                >
                                    <i className="bi bi-check2-circle"></i>
                                    Save Changes
                                </button>

                            </div>

                        </form>

                    </div>

                </div>

            )}

            {/* CHANGE PASSWORD MODAL */}
            {showPasswordModal && (

                <div
                    className="profile-modal-overlay"
                    onClick={() => setShowPasswordModal(false)}
                >

                    <div
                        className="profile-modal password-modal"
                        onClick={(e) => e.stopPropagation()}
                    >

                        <div className="profile-modal-header">

                            <div>
                                <h4>Change Password</h4>
                                <p>Update your account password</p>
                            </div>

                            <button
                                type="button"
                                onClick={() => setShowPasswordModal(false)}
                            >
                                <i className="bi bi-x-lg"></i>
                            </button>

                        </div>

                        <form
                            className="profile-modal-form"
                            onSubmit={handlePasswordSubmit}
                        >

                            <div className="profile-form-group password-field">
                                <label>Current Password</label>
                                <input
                                    type="password"
                                    name="currentPassword"
                                    value={passwordData.currentPassword}
                                    onChange={handlePasswordChange}
                                    required
                                />
                            </div>

                            <div className="profile-form-group password-field">
                                <label>New Password</label>
                                <input
                                    type={showPassword ? "text" : "password"}
                                    name="newPassword"
                                    value={passwordData.newPassword}
                                    onChange={handlePasswordChange}
                                    minLength="8"
                                    required
                                />
                            </div>

                            <div className="profile-form-group password-field">
                                <label>Confirm New Password</label>
                                <input
                                    type={showPassword ? "text" : "password"}
                                    name="confirmPassword"
                                    value={passwordData.confirmPassword}
                                    onChange={handlePasswordChange}
                                    minLength="8"
                                    required
                                />
                            </div>

                            <label className="profile-show-password">
                                <input
                                    type="checkbox"
                                    checked={showPassword}
                                    onChange={(e) => setShowPassword(e.target.checked)}
                                />
                                Show passwords
                            </label>

                            <div className="profile-modal-actions">

                                <button
                                    type="button"
                                    className="profile-modal-cancel"
                                    onClick={() => setShowPasswordModal(false)}
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    className="profile-modal-save"
                                >
                                    <i className="bi bi-shield-check"></i>
                                    Update Password
                                </button>

                            </div>

                        </form>

                    </div>

                </div>

            )}

        </div>

    )
}

export default MyProfile
