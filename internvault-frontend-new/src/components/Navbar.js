import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={{
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "var(--spacing-md) var(--spacing-xl)",
      backgroundColor: "var(--bg-dark)",
      color: "var(--text-white)",
      boxShadow: "var(--shadow-sm)"
    }}>
      <div className="flex items-center gap-md">
        <h2 className="text-xl font-bold" style={{ margin: 0 }}>🚀 InternVault</h2>
      </div>

      <div className="flex items-center gap-lg">
        <Link to="/dashboard" className="btn btn-secondary" style={{
          backgroundColor: "transparent",
          border: "none",
          color: "var(--text-white)",
          padding: "var(--spacing-sm) var(--spacing-md)"
        }}>
          Dashboard
        </Link>
        <Link to="/add" className="btn btn-secondary" style={{
          backgroundColor: "transparent",
          border: "none",
          color: "var(--text-white)",
          padding: "var(--spacing-sm) var(--spacing-md)"
        }}>
          Add Internship
        </Link>
        <Link to="/view" className="btn btn-secondary" style={{
          backgroundColor: "transparent",
          border: "none",
          color: "var(--text-white)",
          padding: "var(--spacing-sm) var(--spacing-md)"
        }}>
          View Internships
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;