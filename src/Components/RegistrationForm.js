import React, { useState } from "react";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useNavigate } from "react-router-dom";
import "./RegistrationForm.css";

export default function RegistrationForm() {
  const [student, setStudent] = useState({
    name: "",
    email: "",
    course: "",
    phone: "",
    address: "",
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setStudent({ ...student, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/students", student);
      toast.success("Student registered successfully!");
      setStudent({ name: "", email: "", course: "", phone: "", address: "" });
      setTimeout(() => navigate("/studentsList"), 1500);
    } catch (error) {
      toast.error(error.response?.data?.message || "Registration failed!");
    }
  };

  return (
    <div className="registration-container">
      <h1 className="registration-title">
        <img
          src="image/graduation-hat.png"
          alt="Graduation Hat"
          className="registration-icon"
        />
        College Registration Form
      </h1>

      <form className="registration-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Full Name</label>
          <input
            type="text"
            name="name"
            value={student.name}
            onChange={handleChange}
            placeholder="Enter your name"
            required
          />
        </div>

        <div className="form-group">
          <label>Email Address</label>
          <input
            type="email"
            name="email"
            value={student.email}
            onChange={handleChange}
            placeholder="Enter your email"
            required
          />
        </div>

        <div className="form-group">
          <label>Course</label>
          <input
            type="text"
            name="course"
            value={student.course}
            onChange={handleChange}
            placeholder="Enter course name"
            required
          />
        </div>

        <div className="form-group">
          <label>Phone Number</label>
          <input
            type="text"
            name="phone"
            value={student.phone}
            onChange={handleChange}
            placeholder="Enter phone number"
            required
          />
        </div>

        <div className="form-group">
          <label>Address</label>
          <input
            type="text"
            name="address"
            value={student.address}
            onChange={handleChange}
            placeholder="Enter your address"
            required
          />
        </div>

        <button type="submit" className="btn-submit">
          Register
        </button>
      </form>

      <ToastContainer position="top-center" />
    </div>
  );
}
