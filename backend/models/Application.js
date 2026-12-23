
const mongoose = require("mongoose");

const applicationSchema = new mongoose.Schema(
    {
        company: {
            type: String,
            required: [true, "Company name is required"],
            trim: true
        },

        position: {
            type: String,
            required: [true, "Job position is required"],
            trim: true
        },

        location: {
            type: String,
            default: "Not specified",
            trim: true
        },

        jobType: {
            type: String,
            enum: ["Internship", "Full-time", "Part-time", "Contract"],
            default: "Internship"
        },

        status: {
            type: String,
            enum: [
                "Applied",
                "Under Review",
                "Interview",
                "Selected",
                "Rejected",
                "Offer"
            ],
            default: "Applied"
        },

        appliedDate: {
            type: Date,
            default: Date.now
        },

        notes: {
            type: String,
            default: "",
            trim: true
        },

        jobLink: {
            type: String,
            default: "",
            trim: true
        }
    },
    {
        timestamps: true
    }
);

const Application = mongoose.model(
    "Application",
    applicationSchema
);

module.exports = Application;
