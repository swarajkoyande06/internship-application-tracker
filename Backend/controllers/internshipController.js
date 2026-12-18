const mongoose = require("mongoose");
const Internship = require("../models/Internship");

const createInternship = async (req, res) => {
  try {
    const { company, position, status, location, jobType, applicationDate, notes } = req.body;

    if (!company || !position) {
        return res.status(400).json({
            message: "Company and position are required",
        });
    }
    const allowedStatuses = ["Applied", "Interview", "Offer", "Rejected"];
    const allowedJobTypes = ["Remote", "On-site", "Hybrid"];
    if (status && !allowedStatuses.includes(status)) {
        return res.status(400).json({
            message: "Invalid application status",
        });
    }
    if (jobType && !allowedJobTypes.includes(jobType)) {
        return res.status(400).json({
            message: "Invalid job type",
        });
    }

    const internship = await Internship.create({
      company,
      position,
      status,
      location,
      jobType,
      applicationDate,
      notes,
      user: req.user,
    });

    res.status(201).json({
      message: "Internship application created successfully",
      internship,
    });

  } catch (error) {
    if (error.name === "ValidationError") {
        return res.status(400).json({
            message: error.message,
        });
    }
    if (error.name === "CastError") {
        return res.status(400).json({
            message: "Invalid data format",
        });
    }
    if (error.code === 11000) {
        return res.status(409).json({
            message: "Duplicate entry",
        });
    }
    res.status(500).json({
        message: "Internal server error",
    });
  }
};

const getInternships = async (req, res) => {
  try {
    const internships = await Internship.find({
      user: req.user,
    }).sort({ createdAt: -1 });

    res.status(200).json({
      count: internships.length,
      internships,
    });

  } catch (error) {
    if (error.name === "CastError") {
        return res.status(400).json({
            message: "Invalid query data",
        });
    }
    
    res.status(500).json({
        message: "Internal server error",
    });
  }
};

const getInternshipById = async (req, res) => {
  try {
    const internship = await Internship.findOne({
      _id: req.params.id,
      user: req.user,
    });

    if (!internship) {
      return res.status(404).json({
        message: "Internship application not found",
      });
    }

    res.status(200).json({
      internship,
    });

  } catch (error) {
    if (error.name === "CastError") {
        return res.status(400).json({
            message: "Invalid internship ID",
        });
    }
    
    res.status(500).json({
        message: "Internal server error",
    });
  }
};

const updateInternship = async (req, res) => {
  try {
    const allowedFields = [
      "company",
      "position",
      "status",
      "location",
      "jobType",
      "applicationDate",
      "notes",
    ];

    const updates = {};

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    });

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        message: "No valid fields provided for update",
      });
    }

    const allowedStatuses = ["Applied", "Interview", "Offer", "Rejected"];
    const allowedJobTypes = ["Remote", "On-site", "Hybrid"];

    if (
      updates.status !== undefined &&
      !allowedStatuses.includes(updates.status)
    ) {
      return res.status(400).json({
        message: "Invalid application status",
      });
    }

    if (
      updates.jobType !== undefined &&
      !allowedJobTypes.includes(updates.jobType)
    ) {
      return res.status(400).json({
        message: "Invalid job type",
      });
    }

    const internship = await Internship.findOneAndUpdate(
      { _id: req.params.id, user: req.user },
      updates,
      { new: true, runValidators: true }
    );

    if (!internship) {
      return res.status(404).json({
        message: "Internship application not found",
      });
    }

    res.status(200).json({
      message: "Internship application updated successfully",
      internship,
    });
  } catch (error) {
    if (error.name === "CastError") {
        return res.status(400).json({
            message: "Invalid internship ID",
        });
    }
    
    if (error.name === "ValidationError") {
        return res.status(400).json({
            message: error.message,
        });
    }
    res.status(500).json({
        message: "Internal server error",});
    }
};


const deleteInternship = async (req, res) => {
  try {
    const internship = await Internship.findOneAndDelete({
      _id: req.params.id,
      user: req.user,
    });

    if (!internship) {
      return res.status(404).json({
        message: "Internship application not found",
      });
    }

    res.status(200).json({
      message: "Internship application deleted successfully",
    });

  } catch (error) {
    if (error.name === "CastError") {
        return res.status(400).json({
            message: "Invalid internship ID",
        });
    }

    res.status(500).json({
        message: "Internal server error",
    });
  }
};

const getDashboardStats = async (req, res) => {
  try {
    const stats = await Internship.aggregate([
      {
        $match: {
          user: new mongoose.Types.ObjectId(req.user),
        },
      },
      {
        $group: {
          _id: "$status",
          count: { $sum: 1 },
        },
      },
    ]);

    const totalApplications = stats.reduce(
      (total, item) => total + item.count,
      0
    );

    const statusCounts = {
      Applied: 0,
      Interview: 0,
      Offer: 0,
      Rejected: 0,
    };

    stats.forEach((item) => {
      statusCounts[item._id] = item.count;
    });

    res.status(200).json({
      totalApplications,
      statusCounts,
      interviewRate:
        totalApplications === 0
          ? 0
          : ((statusCounts.Interview / totalApplications) * 100).toFixed(2),
      offerRate:
        totalApplications === 0
          ? 0
          : ((statusCounts.Offer / totalApplications) * 100).toFixed(2),
    });

  } catch (error) {
    if (error.name === "CastError") {
        return res.status(400).json({
            message: "Invalid user ID",
        });
    }
    res.status(500).json({
        message: "Internal server error",
    });
  }
};

module.exports = {
  createInternship,
  getInternships,
  getInternshipById,
  updateInternship,
  deleteInternship,
  getDashboardStats,
};