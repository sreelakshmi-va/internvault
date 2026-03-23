import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import API from "../services/api";

function ViewInternships() {
  const location = useLocation();
  const isAdmin = location?.state?.isAdmin;

  const [data, setData] = useState([]);
  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    API.get("view/").then(res => setData(res.data));
  }, []);

  const handleApply = async (item) => {
    await API.post("apply/", {
      student_name: user?.username,
      title: item.title,
      company: item.company,
      location: item.location
    });

    alert("Applied successfully 🎉");
  };

  return (
    <div className="container">
      <h2 style={{ textAlign: "center" }}>Internships</h2>

      <div className="grid">
        {data.map((item, i) => (
          <div key={i} className="card">
            <h3>{item.title}</h3>
            <p>{item.company}</p>
            <p>{item.location}</p>

            {!isAdmin && (
              <button className="btn btn-success" onClick={() => handleApply(item)}>
                Apply
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default ViewInternships;