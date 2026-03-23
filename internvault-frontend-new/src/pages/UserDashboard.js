import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function UserDashboard() {
  const navigate = useNavigate();
  const [applications, setApplications] = useState([]);

  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  useEffect(() => {
    API.get("applications/")
      .then((res) => {
        setApplications(
          res.data.filter(app => app.student_name === user?.username)
        );
      });
  }, [user]);

  return (
    <div className="container">

      <div className="header">
        <h2>🎓 User Dashboard</h2>
        <button className="btn btn-danger" onClick={handleLogout}>Logout</button>
      </div>

      <button className="btn btn-primary" onClick={() => navigate("/view")}>
        View Internships
      </button>

      <h3 style={{ marginTop: "20px" }}>My Applications</h3>

      <div className="grid">
        {applications.map(app => (
          <div key={app.id} className="card">
            <h3>{app.title}</h3>
            <p>{app.company}</p>
            <p>{app.location}</p>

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
          </div>
        ))}
      </div>
    </div>
  );
}

export default UserDashboard;