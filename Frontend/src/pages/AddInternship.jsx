
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import "./AddInternship.css";

const AddInternship = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    company: "",
    position: "",
    status: "Applied",
    location: "",
    jobType: "On-site",
    applicationDate: "",
    notes: "",
  });

  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      const payload = { ...formData };
      if (!payload.applicationDate) {
        delete payload.applicationDate;
    }
    await API.post("/internships", payload);
    navigate("/dashboard");
      
    } catch (error) {
      setError(
        error.response?.data?.message || "Failed to add internship."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="form-page">
        <div className="form-container">
            <div className="form-header">
                <h1>Add Internship</h1>
                <p>Track a new internship application.</p>
            </div>
            <form className="internship-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Company</label>
          <input
            name="company"
            value={formData.company}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Position</label>
          <input
            name="position"
            value={formData.position}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Status</label>
          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
          >
            <option value="Applied">Applied</option>
            <option value="Interview">Interview</option>
            <option value="Offer">Offer</option>
            <option value="Rejected">Rejected</option>
          </select>
        </div>

        <div className="form-group">
          <label>Location</label>
          <input
            name="location"
            value={formData.location}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>Job Type</label>
          <select
            name="jobType"
            value={formData.jobType}
            onChange={handleChange}
          >
            <option value="Remote">Remote</option>
            <option value="On-site">On-site</option>
            <option value="Hybrid">Hybrid</option>
          </select>
        </div>

        <div className="form-group">
          <label>Application Date</label>
          <input
            type="date"
            name="applicationDate"
            value={formData.applicationDate}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>Notes</label>
          <textarea
            name="notes"
            value={formData.notes}
            onChange={handleChange}
          />
        </div>

        {error && <p className="form-error">{error}</p>}
        
        <button
            className="form-submit"
            type="submit"
            disabled={submitting}
        >
            {submitting ? "Adding..." : "Add Internship"}
        </button>
      </form>
    </div>
    </div>
  );
};

export default AddInternship;
