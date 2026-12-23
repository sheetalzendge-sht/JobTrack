
const { body, validationResult } = require("express-validator");

const validateApplication = [

    body("company")
        .trim()
        .notEmpty()
        .withMessage("Company name is required")
        .isLength({ max: 100 })
        .withMessage("Company name must be under 100 characters"),

    body("position")
        .trim()
        .notEmpty()
        .withMessage("Job position is required")
        .isLength({ max: 100 })
        .withMessage("Position must be under 100 characters"),

    body("location")
        .optional()
        .trim()
        .isLength({ max: 100 })
        .withMessage("Location must be under 100 characters"),

    body("jobType")
        .optional()
        .isIn(["Internship", "Full-time", "Part-time", "Contract"])
        .withMessage("Invalid job type"),

    body("status")
        .optional()
        .isIn([
            "Applied",
            "Under Review",
            "Interview",
            "Selected",
            "Rejected",
            "Offer"
        ])
        .withMessage("Invalid application status"),

    body("notes")
        .optional()
        .isString()
        .withMessage("Notes must be text")
        .isLength({ max: 1000 })
        .withMessage("Notes must be under 1000 characters"),

    body("jobLink")
        .optional()
        .isString()
        .withMessage("Job link must be text")
        .bail()
        .custom((value) => {
            if (value.trim() === "") return true;

            try {
                const url = new URL(value);

                if (!["http:", "https:"].includes(url.protocol)) {
                    throw new Error();
                }

                return true;
            } catch {
                throw new Error("Enter a valid HTTP or HTTPS job link");
            }
        }),

    (req, res, next) => {

        const errors = validationResult(req);

        if (!errors.isEmpty()) {
            return res.status(400).json({
                success: false,
                message: "Validation failed",
                errors: errors.array().map(error => ({
                    field: error.path,
                    message: error.msg
                }))
            });
        }

        next();
    }
];

module.exports = validateApplication;
