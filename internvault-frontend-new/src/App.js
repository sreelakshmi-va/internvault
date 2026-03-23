import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import UserDashboard from "./pages/UserDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import ViewInternships from "./pages/ViewInternships";
import AddInternship from "./pages/AddInternship";

function App() {
  return (
    <Router>
      <Routes>

        <Route path="/" element={<Login />} />
        <Route path="/user" element={<UserDashboard />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/view" element={<ViewInternships />} />
        <Route path="/add" element={<AddInternship />} />

      </Routes>
    </Router>
  );
}

export default App;