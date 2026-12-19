
import { useState } from 'react';

function AddApplication({ onAddJob }) {
  const [company, setCompany] = useState("");
  const [position, setPosition] = useState("");
  const [dateApplied, setDateApplied] = useState("");
  const [status, setStatus] = useState("Applied");

  function handleSubmit(e) {
    e.preventDefault();

    const newJob = {
      id: Date.now(),
      company: company,
      position: position,
      dateApplied: dateApplied,
      status: status
    };

    onAddJob(newJob);

    // Clear the form
    setCompany("");
    setPosition("");
    setDateApplied("");
    setStatus("Applied");
  }

  return (
    <div className="form-container">
      <h2>Add New Application</h2>

      <form onSubmit={handleSubmit}>
        <label>Company Name</label>
        <input
          type="text"
          placeholder="Enter company name"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          required
        />

        <label>Job Position</label>
        <input
          type="text"
          placeholder="Enter job position"
          value={position}
          onChange={(e) => setPosition(e.target.value)}
          required
        />

        <label>Date Applied</label>
        <input
          type="date"
          value={dateApplied}
          onChange={(e) => setDateApplied(e.target.value)}
          required
        />

        <label>Application Status</label>
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option value="Applied">Applied</option>
          <option value="Interview">Interview</option>
          <option value="Selected">Selected</option>
          <option value="Rejected">Rejected</option>
        </select>

        <button type="submit">Add Application</button>
      </form>
    </div>
  );
}

export default AddApplication;
