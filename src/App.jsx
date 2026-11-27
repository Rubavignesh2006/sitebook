
import { useState } from "react";
import "./App.css";

const initialProjects = [
  { id: 1, name: "Skyline Residence", location: "Chennai", status: "In Progress" },
  { id: 2, name: "Green Valley", location: "Coimbatore", status: "Completed" },
  { id: 3, name: "Urban Heights", location: "Bengaluru", status: "Planning" },
];

function App() {
  const [projects, setProjects] = useState(initialProjects);
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState("");
  const [name, setName] = useState("");
  const [location, setLocation] = useState("");

  const filteredProjects = projects.filter((project) =>
    `${project.name} ${project.location}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  function addProject(event) {
    event.preventDefault();

    if (!name.trim() || !location.trim()) return;

    const newProject = {
      id: Date.now(),
      name: name.trim(),
      location: location.trim(),
      status: "Planning",
    };

    setProjects((previous) => [...previous, newProject]);
    setName("");
    setLocation("");
    setShowForm(false);
  }

  function deleteProject(id) {
    setProjects((previous) =>
      previous.filter((project) => project.id !== id)
    );
  }

  const activeProjects = projects.filter(
    (project) => project.status === "In Progress"
  ).length;

  const completedProjects = projects.filter(
    (project) => project.status === "Completed"
  ).length;

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">S</div>
          <span>SiteBook</span>
        </div>

        <p className="nav-label">WORKSPACE</p>

        <nav>
          <a className="nav-item active" href="#dashboard">
            <span>▦</span> Dashboard
          </a>
          <a className="nav-item" href="#projects">
            <span>▤</span> Projects
          </a>
          <a className="nav-item" href="#visits">
            <span>◷</span> Site Visits
          </a>
          <a className="nav-item" href="#team">
            <span>♙</span> Team
          </a>
        </nav>

        <div className="sidebar-bottom">
          <div className="profile-avatar">A</div>
          <div>
            <strong>Admin User</strong>
            <p>Site Manager</p>
          </div>
        </div>
      </aside>

      <main className="main" id="dashboard">
        <header className="topbar">
          <div>
            <p className="eyebrow">OVERVIEW</p>
            <h1>Dashboard</h1>
            <p className="subtitle">
              Welcome back! Here's what's happening with your sites.
            </p>
          </div>

          <button
            className="primary-button"
            onClick={() => setShowForm(!showForm)}
          >
            + New Project
          </button>
        </header>

        {showForm && (
          <form className="project-form" onSubmit={addProject}>
            <h2>Create New Project</h2>

            <input
              placeholder="Project name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              required
            />

            <input
              placeholder="Project location"
              value={location}
              onChange={(event) => setLocation(event.target.value)}
              required
            />

            <div className="form-actions">
              <button
                type="button"
                className="secondary-button"
                onClick={() => setShowForm(false)}
              >
                Cancel
              </button>

              <button className="primary-button" type="submit">
                Create Project
              </button>
            </div>
          </form>
        )}

        <section className="stats">
          <div className="stat-card">
            <div className="stat-top">
              <span>Total Projects</span>
              <span className="stat-icon">▤</span>
            </div>
            <h2>{projects.length}</h2>
            <p className="stat-note">All registered projects</p>
          </div>

          <div className="stat-card">
            <div className="stat-top">
              <span>Active Projects</span>
              <span className="stat-icon orange">◷</span>
            </div>
            <h2>{activeProjects}</h2>
            <p className="stat-note">Currently in progress</p>
          </div>

          <div className="stat-card">
            <div className="stat-top">
              <span>Completed</span>
              <span className="stat-icon green">✓</span>
            </div>
            <h2>{completedProjects}</h2>
            <p className="stat-note">Successfully completed</p>
          </div>

          <div className="stat-card">
            <div className="stat-top">
              <span>Site Visits</span>
              <span className="stat-icon purple">⌖</span>
            </div>
            <h2>16</h2>
            <p className="stat-note">Sample visit count</p>
          </div>
        </section>

        <section className="project-section" id="projects">
          <div className="section-header">
            <div>
              <h2>Projects</h2>
              <p>Manage and track your construction projects.</p>
            </div>

            <input
              className="search-input"
              placeholder="Search projects..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>

          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>PROJECT NAME</th>
                  <th>LOCATION</th>
                  <th>STATUS</th>
                  <th>ACTION</th>
                </tr>
              </thead>

              <tbody>
                {filteredProjects.map((project) => (
                  <tr key={project.id}>
                    <td>
                      <strong>{project.name}</strong>
                    </td>
                    <td>{project.location}</td>
                    <td>
                      <span
                        className={`status ${project.status === "Completed"
                            ? "completed"
                            : project.status === "In Progress"
                              ? "in-progress"
                              : "planning"
                          }`}
                      >
                        {project.status}
                      </span>
                    </td>
                    <td>
                      <button
                        className="delete-button"
                        onClick={() => deleteProject(project.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}

                {filteredProjects.length === 0 && (
                  <tr>
                    <td colSpan="4" className="empty">
                      No projects found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        <section className="bottom-grid">
          <div className="info-card" id="visits">
            <h2>Upcoming Site Visits</h2>

            <div className="visit-item">
              <div className="visit-date">
                <strong>28</strong>
                <span>NOV</span>
              </div>
              <div>
                <strong>Skyline Residence</strong>
                <p>Chennai · 10:00 AM</p>
              </div>
            </div>

            <div className="visit-item">
              <div className="visit-date">
                <strong>29</strong>
                <span>NOV</span>
              </div>
              <div>
                <strong>Urban Heights</strong>
                <p>Bengaluru · 02:30 PM</p>
              </div>
            </div>
          </div>

          <div className="info-card" id="team">
            <h2>Project Progress</h2>
            <p className="progress-label">Overall sample progress</p>
            <div className="progress-bar">
              <div className="progress-fill" />
            </div>
            <strong>68%</strong>
            <p className="progress-description">
              Sample progress for dashboard preview.
            </p>
          </div>
        </section>

        <footer>
          SiteBook · Construction Project Management
        </footer>
      </main>
    </div>
  );
}

export default App;
