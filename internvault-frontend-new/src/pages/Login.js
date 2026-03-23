import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const res = await API.post("login/", { username, password });

      if (res.data.status === "success") {
        localStorage.setItem("user", JSON.stringify({
          username,
          role: res.data.role
        }));

        res.data.role === "admin"
          ? navigate("/admin")
          : navigate("/user");

      } else {
        alert("Invalid credentials ❌");
      }

    } catch {
      alert("Server error ❌");
    }
  };

  return (
    <div className="container" style={{ textAlign: "center", marginTop: "100px" }}>
      <div className="card" style={{ display: "inline-block" }}>
        <h2>🔐 Login</h2>

        <input placeholder="Username" onChange={(e) => setUsername(e.target.value)} /><br /><br />
        <input type="password" placeholder="Password" onChange={(e) => setPassword(e.target.value)} /><br /><br />

        <button className="btn btn-primary" onClick={handleLogin}>
          Login
        </button>
      </div>
    </div>
  );
}

export default Login;