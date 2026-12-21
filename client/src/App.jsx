import { Routes, Route, Navigate, useNavigate } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import {
  LayoutDashboard,
  BriefcaseBusiness,
  CalendarDays,
  ChartNoAxesCombined,
  Search,
  Bell,
  Plus,
  MapPin,
  Clock,
  MoreHorizontal,
  ArrowUpRight,
  Building2,
  X,
  Menu,
  Pencil,
  Trash2,
} from "lucide-react";
import "./App.css";

const API_URL = "http://localhost:5000/api/jobs";

const getAuthConfig = () => ({
  headers: {
    Authorization: `Bearer ${localStorage.getItem("jobtrack_token")}`,
  },
});

const formatDate = (value) =>
  new Date(value).toLocaleDateString("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric",
  });

const formatJob = (job) => ({
  id: job._id,
  company: job.company,
  role: job.position,
  type: job.type || "Internship",
  date: formatDate(job.applicationDate),
  status: job.status,
  location: job.location || "Not specified",
});

const getInitials = (name) =>
  name
    ?.trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0].toUpperCase())
    .join("") || "U";

const emptyForm = {
  company: "",
  role: "",
  type: "Internship",
  location: "",
  status: "Applied",
};

function Dashboard({ user, onLogout }) {
  const hour = new Date().getHours();
  const greeting =
    hour >= 5 && hour < 12
      ? "Good morning"
      : hour >= 12 && hour < 17
        ? "Good afternoon"
        : hour >= 17 && hour < 21
          ? "Good evening"
          : "Good night";

  const [activePage, setActivePage] = useState("Dashboard");
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [jobs, setJobs] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [showModal, setShowModal] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [form, setForm] = useState(emptyForm);

  // Fetch job applications
  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const response = await axios.get(API_URL, getAuthConfig());
        setJobs(response.data.data.map(formatJob));
      } catch (error) {
        console.error("Error fetching applications:", error);
      }
    };

    fetchJobs();
  }, []);

  // Delete job application
  const deleteJob = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this application?",
    );
    if (!confirmDelete) return;

    try {
      await axios.delete(`${API_URL}/${id}`, getAuthConfig());
      setJobs((previousJobs) => previousJobs.filter((job) => job.id !== id));
    } catch (error) {
      console.error("Error deleting application:", error);
      alert("Unable to delete application.");
    }
  };

  // Edit job application
  const editJob = async (job) => {
    const updatedCompany = window.prompt("Company name:", job.company);
    if (updatedCompany === null) return;

    const updatedRole = window.prompt("Job title:", job.role);
    if (updatedRole === null) return;

    if (!updatedCompany.trim() || !updatedRole.trim()) {
      alert("Company name and job title are required!");
      return;
    }

    try {
      const response = await axios.put(
        `${API_URL}/${job.id}`,
        { company: updatedCompany.trim(), position: updatedRole.trim() },
        getAuthConfig(),
      );
      const updatedJob = response.data.data;

      setJobs((previousJobs) =>
        previousJobs.map((item) =>
          item.id === job.id
            ? {
                ...item,
                company: updatedJob.company,
                role: updatedJob.position,
              }
            : item,
        ),
      );
    } catch (error) {
      console.error("Error updating application:", error);
      alert("Unable to update application.");
    }
  };

  // Add job application
  async function addJob(e) {
    e.preventDefault();

    if (!form.company.trim() || !form.role.trim()) {
      alert("Company name and job title are required!");
      return;
    }

    try {
      const response = await axios.post(
        API_URL,
        {
          company: form.company.trim(),
          position: form.role.trim(),
          type: form.type,
          status: form.status,
          location: form.location,
          notes: "",
        },
        getAuthConfig(),
      );
      const newJob = formatJob(response.data.data);

      setJobs((prevJobs) => [newJob, ...prevJobs]);
      setForm(emptyForm);
      setShowModal(false);
      alert("Application added successfully!");
    } catch (error) {
      console.error("Error adding application:", error);
      alert(
        error.response?.data?.message ||
          "Failed to add application. Please try again.",
      );
    }
  }

  const filteredJobs = useMemo(
    () =>
      jobs.filter((job) => {
        const matchesSearch = `${job.company} ${job.role}`
          .toLowerCase()
          .includes(search.toLowerCase());
        const matchesStatus = filter === "All" || job.status === filter;
        return matchesSearch && matchesStatus;
      }),
    [jobs, search, filter],
  );

  const countByStatus = (status) =>
    jobs.filter((job) => job.status === status).length;

  const stats = [
    {
      label: "Total Applications",
      value: jobs.length,
      icon: BriefcaseBusiness,
      color: "purple",
      change: "All applications",
    },
    {
      label: "Interviews",
      value: countByStatus("Interview"),
      icon: CalendarDays,
      color: "blue",
      change: "Interview stage",
    },
    {
      label: "Offers",
      value: countByStatus("Offer"),
      icon: ChartNoAxesCombined,
      color: "green",
      change: "Offer received",
    },
    {
      label: "Rejected",
      value: countByStatus("Rejected"),
      icon: Building2,
      color: "orange",
      change: "Closed applications",
    },
  ];

  const openPage = (page, status) => {
    setActivePage(page);
    setFilter(status);
    setSearch("");
    setMenuOpen(false);
  };

  return (
    <div className="app-shell">
      <aside className={`sidebar ${menuOpen ? "sidebar-open" : ""}`}>
        <div className="brand">
          <div className="brand-icon">J</div>
          <span>
            JobTrack<span className="brand-dot">.</span>
          </span>
          <button className="close-menu" onClick={() => setMenuOpen(false)}>
            <X size={19} />
          </button>
        </div>

        <div className="nav-label">WORKSPACE</div>
        <nav>
          <a
            href="#dashboard"
            className={`nav-item ${activePage === "Dashboard" ? "active" : ""}`}
            onClick={() => openPage("Dashboard", "All")}
          >
            <LayoutDashboard size={19} /> Dashboard
          </a>

          <a
            href="#applications"
            className={`nav-item ${activePage === "My Applications" ? "active" : ""}`}
            onClick={() => openPage("My Applications", "All")}
          >
            <BriefcaseBusiness size={19} />
            My Applications
            <span className="nav-count">{jobs.length}</span>
          </a>

          <a
            href="#interviews"
            className={`nav-item ${activePage === "Interviews" ? "active" : ""}`}
            onClick={() => openPage("Interviews", "Interview")}
          >
            <CalendarDays size={19} /> Interviews
          </a>

          <a
            href="#analytics"
            className={`nav-item ${activePage === "Analytics" ? "active" : ""}`}
            onClick={() => {
              setActivePage("Analytics");
              setMenuOpen(false);
              document
                .querySelector(".stats-grid")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            <ChartNoAxesCombined size={19} /> Analytics
          </a>
        </nav>

        <div className="sidebar-bottom">
          <div className="upgrade-card">
            <div className="upgrade-icon">✦</div>
            <strong>Stay organized!</strong>
            <p>Keep your career journey on track.</p>
          </div>
          <div className="profile">
            <div className="avatar">{getInitials(user?.name)}</div>
            <div>
              <strong>{user?.name || "User"}</strong>
              <small>{user?.email || "Student account"}</small>
            </div>
            <MoreHorizontal size={20} />
          </div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <button
            className="mobile-menu"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <Menu />
          </button>
          <div className="breadcrumb">
            Workspace <span>/</span> <strong>Dashboard</strong>
          </div>
          <div className="top-actions">
            <span className="today-label">
              {new Date().toLocaleDateString("en-US", {
                weekday: "long",
                month: "long",
                day: "numeric",
                year: "numeric",
              })}
            </span>
            <button
              className="notification"
              onClick={() => {
                setActivePage("Interviews");
                setFilter("Interview");
                setShowNotifications(!showNotifications);
                setShowProfile(false);
                setMenuOpen(false);
              }}
              title="Notifications"
            >
              <Bell size={19} />
              {jobs.length > 0 && <i />}
            </button>
            <button
              className="avatar top-avatar profile-trigger"
              onClick={() => {
                setShowProfile(!showProfile);
                setShowNotifications(false);
              }}
              title="My Profile"
            >
              {getInitials(user?.name)}
            </button>
          </div>

          {showNotifications && (
            <div className="header-dropdown notification-panel">
              <div className="dropdown-heading">
                <strong>Notifications</strong>
                <button
                  type="button"
                  onClick={() => setShowNotifications(false)}
                  aria-label="Close notifications"
                >
                  ×
                </button>
              </div>

              <p className="dropdown-subtitle">Your application updates</p>

              {jobs.length === 0 ? (
                <p className="no-notifications">No application updates yet.</p>
              ) : (
                jobs.slice(0, 5).map((job) => (
                  <div className="notification-item" key={job.id}>
                    <div className="notification-dot" />
                    <div>
                      <strong>{job.company}</strong>
                      <p>
                        {job.role} – {job.status}
                      </p>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {showProfile && (
            <div className="header-dropdown profile-dropdown">
              <div className="profile-summary">
                <div className="avatar">
                  {user?.name?.charAt(0).toUpperCase() || "U"}
                </div>
                <div>
                  <strong>{user?.name || "User"}</strong>
                  <small>{user?.email || "Student account"}</small>
                </div>
              </div>

              <div className="profile-line">
                <span>Workspace</span>
                <strong>JobTrack</strong>
              </div>

              <button
                className="close-profile"
                onClick={() => {
                  setShowProfile(false);
                  onLogout();
                }}
              >
                Logout
              </button>
            </div>
          )}
        </header>

        <section className="dashboard">
          <div className="welcome-row">
            <div>
              <div className="eyebrow">YOUR CAREER JOURNEY</div>
              <h1>
                {greeting}, {user?.name?.trim().split(/\s+/)[0] || "User"}{" "}
                <span>✦</span>
              </h1>
              <p>Here's what's happening with your job applications today.</p>
              <button
                className="primary-btn"
                onClick={() => setShowModal(true)}
              >
                <Plus size={18} /> Add Application
              </button>
            </div>
          </div>

          <div className="stats-grid">
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <div className="stat-card" key={stat.label}>
                  <div className="stat-top">
                    <span>{stat.label}</span>
                    <div className={`stat-icon ${stat.color}`}>
                      <Icon size={20} />
                    </div>
                  </div>
                  <h2>{stat.value}</h2>
                  <div className="stat-foot">
                    <ArrowUpRight size={15} /> {stat.change}
                  </div>
                </div>
              );
            })}
          </div>

          <section className="applications-card">
            <div className="section-heading">
              <div>
                <h2>Recent Applications</h2>
                <p>Manage and track your job applications.</p>
              </div>
              <button
                className="text-btn"
                onClick={() => {
                  setFilter("All");
                  setSearch("");
                }}
              >
                View all <ArrowUpRight size={16} />
              </button>
            </div>

            <div className="table-tools">
              <div className="search-box">
                <Search size={18} />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search company or role..."
                />
              </div>
              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
              >
                <option>All</option>
                <option>Applied</option>
                <option>Interview</option>
                <option>Offer</option>
                <option>Rejected</option>
              </select>
            </div>

            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>COMPANY & ROLE</th>
                    <th>JOB TYPE</th>
                    <th>DATE APPLIED</th>
                    <th>STATUS</th>
                    <th>LOCATION</th>
                    <th>ACTIONS</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredJobs.map((job) => (
                    <tr key={job.id}>
                      <td>
                        <div className="company-cell">
                          <div className="company-logo">
                            {job.company.charAt(0)}
                          </div>
                          <div>
                            <strong>{job.company}</strong>
                            <small>{job.role}</small>
                          </div>
                        </div>
                      </td>
                      <td>{job.type}</td>
                      <td>{job.date}</td>
                      <td>
                        <span className={`status ${job.status.toLowerCase()}`}>
                          {job.status}
                        </span>
                      </td>
                      <td>
                        <span className="location">
                          <MapPin size={14} />
                          {job.location}
                        </span>
                      </td>
                      <td>
                        <div className="action-buttons">
                          <button
                            className="edit-btn"
                            onClick={() => editJob(job)}
                          >
                            <Pencil size={16} />
                          </button>
                          <button
                            className="delete-btn"
                            onClick={() => deleteJob(job.id)}
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {filteredJobs.length === 0 && (
                    <tr>
                      <td colSpan="6" className="empty-state">
                        No applications found. Try another search or add an
                        application.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            <div className="table-footer">
              <span>
                Showing {filteredJobs.length} of {jobs.length} applications
              </span>
              <span>
                <Clock size={14} /> Updated just now
              </span>
            </div>
          </section>

          <footer>
            © 2026 JobTrack. Built to organize your career journey.
          </footer>
        </section>
      </main>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <form
            className="job-modal"
            onSubmit={addJob}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-heading">
              <div>
                <h2>Add application</h2>
                <p>Enter the details of your job application.</p>
              </div>
              <button type="button" onClick={() => setShowModal(false)}>
                <X />
              </button>
            </div>

            <label>
              Company name
              <input
                required
                value={form.company}
                onChange={(e) => setForm({ ...form, company: e.target.value })}
                placeholder="e.g. Google"
              />
            </label>

            <label>
              Job title
              <input
                required
                value={form.role}
                onChange={(e) => setForm({ ...form, role: e.target.value })}
                placeholder="e.g. Software Developer Intern"
              />
            </label>

            <div className="form-row">
              <label>
                Job type
                <select
                  value={form.type}
                  onChange={(e) => setForm({ ...form, type: e.target.value })}
                >
                  <option>Internship</option>
                  <option>Full-time</option>
                  <option>Part-time</option>
                </select>
              </label>
              <label>
                Status
                <select
                  value={form.status}
                  onChange={(e) => setForm({ ...form, status: e.target.value })}
                >
                  <option>Applied</option>
                  <option>Interview</option>
                  <option>Offer</option>
                  <option>Rejected</option>
                </select>
              </label>
            </div>

            <label>
              Location
              <input
                value={form.location}
                onChange={(e) => setForm({ ...form, location: e.target.value })}
                placeholder="e.g. Pune / Remote"
              />
            </label>

            <button className="primary-btn submit-btn" type="submit">
              <Plus size={18} /> Save application
            </button>
          </form>
        </div>
      )}
    </div>
  );
}

function App() {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("jobtrack_user");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const navigate = useNavigate();

  const handleLogin = (data) => {
    localStorage.setItem("jobtrack_token", data.token);
    localStorage.setItem("jobtrack_user", JSON.stringify(data.user));
    setUser(data.user);
  };

  const handleLogout = () => {
    localStorage.removeItem("jobtrack_token");
    localStorage.removeItem("jobtrack_user");
    setUser(null);
    navigate("/login");
  };

  return (
    <Routes>
      <Route
        path="/login"
        element={user ? <Navigate to="/" /> : <Login onLogin={handleLogin} />}
      />
      <Route
        path="/register"
        element={
          user ? <Navigate to="/" /> : <Register onLogin={handleLogin} />
        }
      />
      <Route
        path="/"
        element={
          user ? (
            <Dashboard user={user} onLogout={handleLogout} />
          ) : (
            <Navigate to="/login" />
          )
        }
              />
    </Routes>
  );
}

export default App;
