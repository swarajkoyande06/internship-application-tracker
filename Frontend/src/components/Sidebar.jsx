
import { NavLink, Link, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  BriefcaseBusiness,
  PlusCircle,
  LogOut,
} from "lucide-react";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

const Sidebar = () => {
  const { logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
  const confirmLogout = window.confirm(
    "Are you sure you want to logout?"
  );

  if (confirmLogout) {
    logout();
    navigate("/login");
  }
};

  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <h2>InternTrack</h2>
        <p>Career Management</p>
      </div>

      <nav className="sidebar-nav">
        <NavLink to="/dashboard" end className="sidebar-link">
          <LayoutDashboard size={20} />
          <span>Dashboard</span>
        </NavLink>

        <Link to="/dashboard#applications" className="sidebar-link"
        onClick={() => {
            document.getElementById("applications")?.scrollIntoView({
            behavior: "smooth",
            block: "start",
            });
        }}
        >
            <BriefcaseBusiness size={20} />
            <span>My Applications</span>
        </Link>

        <NavLink to="/add-internship" className="sidebar-link">
          <PlusCircle size={20} />
          <span>Add Internship</span>
        </NavLink>
      </nav>

      <button className="sidebar-logout" onClick={handleLogout}>
        <LogOut size={20} />
        <span>Logout</span>
      </button>
    </aside>
  );
};

export default Sidebar;
