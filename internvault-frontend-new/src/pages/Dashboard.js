import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h1>Welcome to InternVault 🚀</h1>

      <div style={cardContainer}>
        <div style={card} onClick={() => navigate("/add")}>
          ➕ Add Internship
        </div>

        <div style={card} onClick={() => navigate("/view")}>
          📋 View Internships
        </div>
      </div>
    </div>
  );
}

const cardContainer = {
  display: "flex",
  justifyContent: "center",
  gap: "20px",
  marginTop: "30px"
};

const card = {
  background: "white",
  padding: "30px",
  width: "200px",
  borderRadius: "10px",
  boxShadow: "0 0 10px rgba(0,0,0,0.1)",
  cursor: "pointer"
};

export default Dashboard;