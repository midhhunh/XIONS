const Doctor = require("../models/Doctor");

const doctorAuth = async (req, res, next) => {
    try {
        const doctor = await Doctor.findById(req.userId);

        if (!doctor) {
            return res.status(404).json({
                success: false,
                message: "Doctor account not found."
            });
        }

        if (doctor.approvalStatus !== "Approved") {
            return res.status(403).json({
                success: false,
                message: "Your account is not approved."
            });
        }

        if (!doctor.isActive) {
            return res.status(403).json({
                success: false,
                message: "Your account is inactive."
            });
        }

        req.doctor = doctor;
        req.doctorId = doctor._id;
        req.hospitalId = doctor.hospitalId;

        next();

    } catch (error) {
        console.error("Doctor Authentication Error:", error);

        return res.status(500).json({
            success: false,
            message: "Doctor authentication failed."
        });
    }
};

module.exports = doctorAuth;