import React, { useState, useEffect } from "react";
import "./CollegeForm.css";
import { Link, useNavigate, useParams } from "react-router-dom";

const CollegeApplicationForm = () => {
  const { collegeName } = useParams();  // Get selected college from URL
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    gender: "",
    address: "",
    course: "",
    college: collegeName || "",   // Auto-filled college
  });

  const courses = [
    "B.E CSE",
    "B.E ECE",
    "B.Com",
    "MBA",
    "BBA",
    "B.Tech IT",
  ];

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleCancel = () => {
    navigate("/"); // back to main site
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(form);
    alert("Application Submitted Successfully!");
  };

  return (
    <div className="application-container">
      <form className="application-form" onSubmit={handleSubmit}>
        <h2>Apply for {collegeName}</h2>
        <p>Fill in your details to proceed with your admission</p>

        <div className="form-row">
          <div className="form-group">
            <label>Student Name</label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Phone Number</label>
            <input
              type="text"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Gender</label>
            <select name="gender" value={form.gender} onChange={handleChange}>
              <option value="">Select Gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
          </div>
        </div>

        {/* Removed college dropdown — college comes from URL */}
        
        <div className="form-group">
          <label>Select Course</label>
          <select name="course" value={form.course} onChange={handleChange}>
            <option value="">Choose Course</option>
            {courses.map((c, i) => (
              <option key={i} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group full-width">
          <label>Address</label>
          <textarea
            name="address"
            value={form.address}
            onChange={handleChange}
            rows="3"
          ></textarea>
        </div>

        {/* Buttons Same Row */}
        <div style={{ display: "flex", gap: "10px", marginTop: "20px" }}>
          <button type="submit" className="submit-btn">
            Submit Application
          </button>

          <button type="button" className="cancel-btn" onClick={handleCancel}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default CollegeApplicationForm;
