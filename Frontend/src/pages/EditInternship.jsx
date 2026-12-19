import "./EditInternship.css";
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../services/api";

const EditInternship = () => {
  const { id } = useParams();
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

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  // Fetch existing internship
  useEffect(() => {
    const fetchInternship = async () => {
      try {
        const response = await API.get(`/internships/${id}`);
        const internship = response.data.internship;

        setFormData({
          company: internship.company || "",
          position: internship.position || "",
          status: internship.status || "Applied",
          location: internship.location || "",
          jobType: internship.jobType || "On-site",
          applicationDate: internship.applicationDate
            ? internship.applicationDate.split("T")[0]
            : "",
          notes: internship.notes || "",
        });
      } catch (error) {
        setError("Failed to load internship details.");
      } finally {
        setLoading(false);
      }
    };

    fetchInternship();
  }, [id]);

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

      await API.put(`/internships/${id}`, payload);

      navigate("/dashboard");
    } catch (error) {
      setError(
        error.response?.data?.message || "Failed to update internship."
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <p>Loading internship...</p>;
  if (error && !formData.company) return <p>{error}</p>;

return (
  <div className="form-page">
    <div className="form-container">
      <div className="form-header">
        <h1>Edit Internship</h1>
        <p>Update the details of your internship application.</p>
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
        <div className="edit-actions">
            <button type="submit" className="form-submit" disabled={submitting}>
            {submitting ? "Updating..." : "Update Internship"}
            </button>

            <button
                type="button"
                className="edit-cancel"
                onClick={() => navigate("/dashboard")}
            >
                Cancel
            </button>
        </div>
      </form>
     </div>
    </div>
  );
};

export default EditInternship;
