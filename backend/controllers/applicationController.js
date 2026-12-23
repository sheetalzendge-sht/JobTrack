

const allowedFields = [
    "company",
    "position",
    "location",
    "jobType",
    "status",
    "appliedDate",
    "notes",
    "jobLink"
];

const getAllowedFields = (data) => {
    const filteredData = {};

    allowedFields.forEach((field) => {
        if (Object.prototype.hasOwnProperty.call(data, field)) {
            filteredData[field] = data[field];
        }
    });

    return filteredData;
};
const Application = require("../models/Application");

// 1. CREATE APPLICATION
const createApplication = async (req, res) => {
    try {
        const application = await Application.create(req.body);

        res.status(201).json({
            success: true,
            message: "Application added successfully",
            data: application
        });

    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};


// 2. GET ALL APPLICATIONS
const getApplications = async (req, res) => {
    try {
        const applications = await Application.find()
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: applications.length,
            data: applications
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// 3. GET SINGLE APPLICATION
const getApplicationById = async (req, res) => {
    try {
        const application = await Application.findById(
            req.params.id
        );

        if (!application) {
            return res.status(404).json({
                success: false,
                message: "Application not found"
            });
        }

        res.status(200).json({
            success: true,
            data: application
        });

    } catch (error) {
        res.status(400).json({
            success: false,
            message: "Invalid application ID"
        });
    }
};


// 4. UPDATE APPLICATION
const updateApplication = async (req, res) => {
    try {
        const application = await Application.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!application) {
            return res.status(404).json({
                success: false,
                message: "Application not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Application updated successfully",
            data: application
        });

    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};


// 5. DELETE APPLICATION
const deleteApplication = async (req, res) => {
    try {
        const application = await Application.findByIdAndDelete(
            req.params.id
        );

        if (!application) {
            return res.status(404).json({
                success: false,
                message: "Application not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Application deleted successfully"
        });

    } catch (error) {
        res.status(400).json({
            success: false,
            message: "Invalid application ID"
        });
    }
};


module.exports = {
    createApplication,
    getApplications,
    getApplicationById,
    updateApplication,
    deleteApplication
};
