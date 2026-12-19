import { useState, useEffect } from "react";
import AddApplication from "./AddApplication";
import "./App.css";

function App() {
  const [applications, setApplications] = useState(() => {
    const savedApplications = localStorage.getItem("applications");

    return savedApplications ? JSON.parse(savedApplications) : [];
  });

  const [searchTerm, setSearchTerm] = useState("");

  const [statusFilter, setStatusFilter] = useState("All");

  useEffect(() => {
    localStorage.setItem("applications", JSON.stringify(applications));
  }, [applications]);

  function handleAddJob(newJob) {
    setApplications((prevApplications) => [...prevApplications, newJob]);
  }

  function handleEditJob(job) {
    const updatedCompany = prompt("Enter company name:", job.company);

    if (updatedCompany === null || updatedCompany.trim() === "") {
      return;
    }

    const updatedPosition = prompt("Enter job position:", job.position);

    if (updatedPosition === null || updatedPosition.trim() === "") {
      return;
    }

    const updatedDate = prompt("Enter application date:", job.dateApplied);

    if (updatedDate === null || updatedDate.trim() === "") {
      return;
    }

    const updatedStatus = prompt(
      "Enter status (Applied, Interview, Selected, Rejected):",
      job.status,
    );

    if (updatedStatus === null) {
      return;
    }

    setApplications((prevApplications) =>
      prevApplications.map((item) =>
        item.id === job.id
          ? {
              ...item,
              company: updatedCompany,
              position: updatedPosition,
              dateApplied: updatedDate,
              status: updatedStatus,
            }
          : item,
      ),
    );
  }

  const filteredApplications = applications.filter((job) => {
    const matchesSearch =
      job.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.position.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus = statusFilter === "All" || job.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const totalApplications = applications.length;

  const totalInterviews = applications.filter(
    (job) => job.status === "Interview",
  ).length;

  const totalSelected = applications.filter(
    (job) => job.status === "Selected",
  ).length;

  const totalRejected = applications.filter(
    (job) => job.status === "Rejected",
  ).length;
  return (
    <div className="dashboard">
      {/* Sidebar */}
      <aside className="sidebar">
        <h2 className="logo">JobTrack.</h2>

        <nav>
          <a className="active" href="#">
            Dashboard
          </a>
          <a href="#">My Applications</a>
          <a href="#">Interviews</a>
          <a href="#">Settings</a>
        </nav>

        <div className="profile">
          <div className="avatar">K</div>
          <div>
            <h4>Kusum</h4>
            <p>Job Seeker</p>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        <header className="topbar">
          <div>
            <h1>Dashboard</h1>
            <p>Welcome back! Here's your job search overview.</p>
          </div>

          <button className="add-btn">+ Add Application</button>
        </header>

        {/* Statistics */}
        <section className="stats">
          <div className="stat-card">
            <p>Total Applications</p>
            <h2>{totalApplications}</h2>
            <span>All applications</span>
          </div>

          <div className="stat-card">
            <p>Interviews</p>
            <h2>{totalInterviews}</h2>
            <span>Interview opportunities</span>
          </div>

          <div className="stat-card">
            <p>Selected</p>
            <h2>{totalSelected}</h2>
            <span>Congratulations!</span>
          </div>

          <div className="stat-card">
            <p>Rejected</p>
            <h2>{totalRejected}</h2>
            <span>Keep trying!</span>
          </div>
        </section>

        {/* Recent Applications */}
        <section className="applications">
          <h2>Recent Applications</h2>
          
          <div className="filter-container">
            <input
              type="text"
              placeholder="Search company or position..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="All">All Applications</option>
              <option value="Applied">Applied</option>
              <option value="Interview">Interview</option>
              <option value="Selected">Selected</option>
              <option value="Rejected">Rejected</option>
            </select>

          </div>
          <table>
            <thead>
              <tr>
                <th>Company</th>
                <th>Position</th>
                <th>Date Applied</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredApplications.length === 0 ? (
                <tr>
                  <td colSpan="5" className="empty-message">
                    No applications found.
                  </td>
                </tr>
              ) : (
                filteredApplications.map((job) => (
                  <tr key={job.id}>
                    <td>{job.company}</td>
                    <td>{job.position}</td>
                    <td>{job.dateApplied}</td>
                    <td>
                      <span className={`status ${job.status.toLowerCase()}`}>
                        {job.status}
                      </span>
                    </td>
                    <td>
                      {/* Keep your existing Edit and Delete buttons here */}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </section>
        <AddApplication onAddJob={handleAddJob} />
      </main>
    </div>
  );
}
export default App;
