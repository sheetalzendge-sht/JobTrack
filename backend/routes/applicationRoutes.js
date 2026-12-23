
const express = require("express");
const router = express.Router();

const {
    createApplication,
    getApplications,
    getApplicationById,
    updateApplication,
    deleteApplication
} = require("../controllers/applicationController");

const validateApplication = require("../middleware/validateApplication");

router.route("/")
    .post(validateApplication, createApplication)
    .get(getApplications);

router.route("/:id")
    .get(getApplicationById)
    .put(validateApplication, updateApplication)
    .delete(deleteApplication);

module.exports = router;
