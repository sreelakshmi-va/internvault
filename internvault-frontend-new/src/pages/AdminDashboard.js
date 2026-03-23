import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import API from "../services/api";

function AdminDashboard() {
  const navigate = useNavigate();
  const [applications, setApplications] = useState([]);

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  const fetchData = () => {
    API.get("applications/").then(res => setApplications(res.data));
  };

  useEffect(() => { fetchData(); }, []);

  const updateStatus = async (id, status) => {
    await API.post("update-status/", { id, status });
    fetchData();
  };

  return (
    <div className="container">

      <div className="header">
        <h2>👨‍💼 Admin Dashboard</h2>
        <button className="btn btn-danger" onClick={handleLogout}>Logout</button>
      </div>

      <button className="btn btn-primary" onClick={() => navigate("/add")}>
        Add Internship
      </button>

      <button className="btn" onClick={() => navigate("/view", { state: { isAdmin: true } })}>
        View Internships
      </button>

      <h3 style={{ marginTop: "20px" }}>Applications</h3>

      <div className="grid">
        {applications.map(app => (
          <div key={app.id} className="card">
            <h3>{app.title}</h3>
            <p>{app.student_name}</p>
            <p>{app.company}</p>

            <p>
              Status:
              <span className={
                app.status === "Approved"
                  ? "status-approved"
                  : app.status === "Rejected"
                  ? "status-rejected"
                  : "status-pending"
              }>
                {" "}{app.status}
              </span>
            </p>

            <button className="btn btn-success" onClick={() => updateStatus(app.id, "Approved")}>
              Approve
            </button>

            <button className="btn btn-danger" onClick={() => updateStatus(app.id, "Rejected")}>
              Reject
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default AdminDashboard;