import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../services/api";
import "./ViewInternship.css";

const ViewInternship = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [internship, setInternship] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

useEffect(() => {
  const fetchInternship = async () => {
    try {
      const response = await API.get(`/internships/${id}`);
      setInternship(response.data.internship);
    } catch (error) {
      setError(
        error.response?.data?.message || "Failed to load internship details."
      );
    } finally {
      setLoading(false);
    }
  };

  fetchInternship();
}, [id]);

if (loading) {
  return <p>Loading internship details...</p>;
}

if (error) {
  return (
    <div>
      <p>{error}</p>
      <button onClick={() => navigate("/dashboard")}>
        Back to Dashboard
      </button>
    </div>
  );
}

if (!internship) {
  return <p>Internship not found.</p>;
}

return (
  <div className="view-page">
    <div className="view-container">
      <div className="view-header">
        <div>
          <h1>Internship Details</h1>
          <p>Complete information about your application.</p>
        </div>

        <span className={`status-badge status-${internship.status.toLowerCase()}`}>
          {internship.status}
        </span>
      </div>

      <div className="view-details">
        <div className="detail-group">
          <label>Company</label>
          <p>{internship.company}</p>
        </div>

        <div className="detail-group">
          <label>Position</label>
          <p>{internship.position}</p>
        </div>

        <div className="detail-group">
          <label>Location</label>
          <p>{internship.location || "Not specified"}</p>
        </div>

        <div className="detail-group">
          <label>Job Type</label>
          <p>{internship.jobType}</p>
        </div>

        <div className="detail-group">
          <label>Application Date</label>
          <p>
            {internship.applicationDate
              ? new Date(internship.applicationDate).toLocaleDateString()
              : "Not specified"}
          </p>
        </div>

        <div className="detail-group">
          <label>Notes</label>
          <p className="detail-notes">
            {internship.notes || "No notes added."}
          </p>
        </div>
      </div>

      <div className="view-actions">
        <button onClick={() => navigate(`/edit-internship/${id}`)}>
          Edit Internship
        </button>

        <button onClick={() => navigate("/dashboard")}>
          Back to Dashboard
        </button>
      </div>
    </div>
  </div>
);
};

export default ViewInternship;