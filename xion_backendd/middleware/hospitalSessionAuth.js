const hospitalSessionAuth = (req, res, next) => {
    try {
        // Check whether a hospital session exists
        if (!req.session || !req.session.hospitalId) {
            return res.status(401).json({
                success: false,
                message: "Session expired. Please login again."
            });
        }

        // Verify hospital administrator role
        if (req.session.role !== "hospital") {
            return res.status(403).json({
                success: false,
                message: "Access denied. Hospital administrators only."
            });
        }

        // Store authenticated hospital ID
        req.hospitalId = req.session.hospitalId;

        next();

    } catch (error) {
        console.error("Hospital Session Authentication Error:", error);

        return res.status(500).json({
            success: false,
            message: "Session authentication failed."
        });
    }
};

module.exports = hospitalSessionAuth;