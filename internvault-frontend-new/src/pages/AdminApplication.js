import { useEffect, useState } from "react";
import API from "../services/api";

function AdminApplications() {
  const [applications, setApplications] = useState([]);

  // 🔄 Fetch applications
  const fetchApplications = () => {
    API.get("applications/")
      .then((res) => setApplications(res.data))
      .catch((err) => console.log(err));
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  // 🔄 Update status
  const updateStatus = async (id, status) => {
    try {
      await API.post("update-status/", {
        id: id,
        status: status
      });

      alert("Status updated ✅");

      // refresh list
      fetchApplications();

    } catch (err) {
      console.log(err);
      alert("Error updating status ❌");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2 style={{ textAlign: "center" }}>Admin - Applications</h2>

      <div style={container}>
        {applications.map((app) => (
          <div key={app.id} style={card}>
            <h3>{app.title}</h3>
            <p><b>Student:</b> {app.student_name}</p>
            <p><b>Company:</b> {app.company}</p>
            <p><b>Status:</b> {app.status}</p>

            <div style={{ marginTop: "10px" }}>
              <button
                onClick={() => updateStatus(app.id, "Approved")}
                style={approveBtn}
              >
                ✅ Approve
              </button>

              <button
                onClick={() => updateStatus(app.id, "Rejected")}
                style={rejectBtn}
              >
                ❌ Reject
              </button>

              <button
                onClick={() => updateStatus(app.id, "Pending")}
                style={pendingBtn}
              >
                ⏳ Pending
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// 🎨 Styles
const container = {
  display: "flex",
  flexWrap: "wrap",
  gap: "20px",
  justifyContent: "center"
};

const card = {
  background: "white",
  padding: "20px",
  width: "250px",
  borderRadius: "10px",
  boxShadow: "0 0 10px rgba(0,0,0,0.1)"
};

const approveBtn = {
  background: "green",
  color: "white",
  margin: "5px",
  padding: "5px 10px",
  border: "none"
};

const rejectBtn = {
  background: "red",
  color: "white",
  margin: "5px",
  padding: "5px 10px",
  border: "none"
};

const pendingBtn = {
  background: "orange",
  color: "white",
  margin: "5px",
  padding: "5px 10px",
  border: "none"
};

export default AdminApplications;