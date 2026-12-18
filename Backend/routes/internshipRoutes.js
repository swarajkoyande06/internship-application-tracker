const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
  createInternship,
  getInternships,
  getInternshipById,
  updateInternship,
  deleteInternship,
  getDashboardStats,
} = require("../controllers/internshipController");

// All routes require authentication
router.use(protect);

// Create application
router.post("/", createInternship);

// Get all applications
router.get("/", getInternships);

// Get dashboard stats
router.get("/stats", getDashboardStats);

// Get single application
router.get("/:id", getInternshipById);

// Update application
router.put("/:id", updateInternship);

// Delete application
router.delete("/:id", deleteInternship);

module.exports = router;