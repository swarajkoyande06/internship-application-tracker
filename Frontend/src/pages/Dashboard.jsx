
import { useState, useEffect, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import API from "../services/api";
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";
import Sidebar from "../components/Sidebar";


const Dashboard = () => {
  const { user, logout } = useContext(AuthContext);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [internships, setInternships] = useState([]);
  const navigate = useNavigate();
  const [statusFilter, setStatusFilter] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [sortOrder, setSortOrder] = useState("newest");

 useEffect(() => {
  const fetchDashboardData = async () => {
    try {
      const [statsResponse, internshipResponse] = await Promise.all([
        API.get("/internships/stats"),
        API.get("/internships"),
      ]);

      setStats(statsResponse.data);
      setInternships(internshipResponse.data.internships);
    } catch (error) {
      console.error(error);
      setError("Failed to load dashboard data.");
    } finally {
      setLoading(false);
    }
  };

  fetchDashboardData();
}, []);

const handleDelete = async (id) => {
  const confirmed = window.confirm(
    "Are you sure you want to delete this internship application?"
  );

  if (!confirmed) return;

  try {
    await API.delete(`/internships/${id}`);

    setInternships((prev) =>
      prev.filter((internship) => internship._id !== id)
    );

    const statsResponse = await API.get("/internships/stats");
    setStats(statsResponse.data);

  } catch (error) {
    console.error(error);
    setError("Failed to delete internship application.");
  }
};

  const handleLogout = () => {
    logout();
  };

  if (loading) return <p>Loading dashboard...</p>;
  if (error) return <p>{error}</p>;

const filteredInternships = internships
  .filter((internship) => {
    const matchesStatus =
      statusFilter === "All" || internship.status === statusFilter;

    const matchesSearch =
      internship.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
      internship.position.toLowerCase().includes(searchTerm.toLowerCase());

    return matchesStatus && matchesSearch;
  })
  .sort((a, b) => {
    const dateA = new Date(a.applicationDate);
    const dateB = new Date(b.applicationDate);

    return sortOrder === "newest"
      ? dateB - dateA
      : dateA - dateB;
  });
return (
  <>
    <Sidebar />
    <div className="dashboard">
    <header className="dashboard-header">
      <div>
        <h1>InternTrack</h1>
        <p>Track and manage your internship applications.</p>
      </div>

      <div className="dashboard-actions">
        <button
          className="btn btn-primary"
          onClick={() => navigate("/add-internship")}
        >
          + Add Internship
        </button>
      </div>
    </header>

    <section className="dashboard-section">
      <h2>Dashboard Overview</h2>

      <div className="stats-grid">
        <div className="stat-card">
          <p>Total Applications</p>
          <h3>{stats.totalApplications}</h3>
        </div>

        <div className="stat-card">
          <p>Applied</p>
          <h3>{stats.statusCounts.Applied}</h3>
        </div>

        <div className="stat-card">
          <p>Interviews</p>
          <h3>{stats.statusCounts.Interview}</h3>
        </div>

        <div className="stat-card">
          <p>Offers</p>
          <h3>{stats.statusCounts.Offer}</h3>
        </div>

        <div className="stat-card">
          <p>Rejected</p>
          <h3>{stats.statusCounts.Rejected}</h3>
        </div>
      </div>
    </section>

    <section className="dashboard-section">
      <h2>Application Rates</h2>
      <div className="stats-grid">
        <div className="stat-card">
          <p>Interview Rate</p>
          <h3>{stats.interviewRate}%</h3>
        </div>

        <div className="stat-card">
          <p>Offer Rate</p>
          <h3>{stats.offerRate}%</h3>
        </div>
      </div>
    </section>

    <section className="dashboard-section" id="applications">
      <h2>My Applications</h2>
      <div className="application-filters">
      <input
      type="text"
      className="application-search"
      placeholder="Search by company or position..."
      value={searchTerm}
      onChange={(e) => setSearchTerm(e.target.value)}
      />
      <select
      className="application-filter"
      value={statusFilter}
      onChange={(e) => setStatusFilter(e.target.value)}
      >
        <option value="All">All Applications</option>
        <option value="Applied">Applied</option>
        <option value="Interview">Interview</option>
        <option value="Offer">Offer</option>
        <option value="Rejected">Rejected</option>
    </select>

    <select
    className="application-filter"
    value={sortOrder}
    onChange={(e) => setSortOrder(e.target.value)}
    >
        <option value="newest">Newest First</option>
        <option value="oldest">Oldest First</option>
    </select>
    </div>

      {filteredInternships.length === 0 ? (
        <div className="empty-state">
            <h3>No applications found</h3>
            <p>
                Try changing your search or selecting a different status filter.
            </p>
        </div>
    ) : (
    <div className="application-list">
        {filteredInternships.map((internship) => (
                <div className="application-card" key={internship._id}>
                <h3>{internship.company}</h3>
                <p>{internship.position}</p>
                <span className={`status-badge status-${internship.status.toLowerCase()}`}>
                    {internship.status}
                </span>
                <p>Location: {internship.location || "Not specified"}</p>
                <p>Job Type: {internship.jobType}</p>
                <p>
                    Application Date:{" "}
                    {new Date(internship.applicationDate).toLocaleDateString()}
                </p>

                <div className="application-actions">
                <button
                className="btn btn-primary"
                onClick={() =>
                 navigate(`/view-internship/${internship._id}`)
                }
                >
                    View Details
                </button>
                <button
                    className="btn btn-primary"
                    onClick={() =>
                        navigate(`/edit-internship/${internship._id}`)
                    } 
                    >
                        Edit
                </button>

                <button
                  className="btn btn-danger"
                  onClick={() => handleDelete(internship._id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  </div>
    </>
);

};

export default Dashboard;
