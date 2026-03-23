import { useState } from "react";
import API from "../services/api";

function AddInternship() {
  const [title, setTitle] = useState("");
  const [company, setCompany] = useState("");
  const [location, setLocation] = useState("");

  const handleSubmit = async () => {
    // ✅ Validation
    if (!title || !company || !location) {
      alert("Please fill all fields");
      return;
    }

    try {
      const res = await API.post("add/", {
        title: title,
        company: company,
        location: location
      });

      console.log("RESPONSE:", res.data);
      alert("Internship Added Successfully 🎉");

      // ✅ Clear form
      setTitle("");
      setCompany("");
      setLocation("");

    } catch (error) {
      console.log("ERROR:", error.response || error.message);
      alert("Error adding internship ❌");
    }
  };

  return (
    <div style={container}>
      <div style={box}>
        <h2>Add Internship</h2>

        <input
          type="text"
          placeholder="Enter Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          type="text"
          placeholder="Enter Company"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
        />

        <input
          type="text"
          placeholder="Enter Location"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        />

        <button onClick={handleSubmit}>Submit</button>
      </div>
    </div>
  );
}

const container = {
  display: "flex",
  justifyContent: "center",
  marginTop: "50px"
};

const box = {
  background: "white",
  padding: "30px",
  borderRadius: "10px",
  display: "flex",
  flexDirection: "column",
  gap: "10px",
  width: "300px",
  boxShadow: "0 0 10px rgba(0,0,0,0.1)"
};

export default AddInternship;