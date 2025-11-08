import axios from "axios";
import React, { useState } from "react";
import { toast, ToastContainer } from "react-toastify";
import "./Contact.css";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/contact", form);
      toast.success(res.data.message || "Message sent successfully!");
      setForm({
        name: "",
        email: "",
        message: "",
      });
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to send message!");
    }
  };

  return (
    <div className="contact-container">
      <h1>Contact Us</h1>
      <p>Have any questions or need help? We'd love to hear from you!</p>

      <div className="contact-box">
        <form className="contact-form" onSubmit={handleSubmit}>
          <label>Name</label>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Enter your name"
            required
          />

          <label>Email</label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Enter your email"
            required
          />

          <label>Message</label>
          <textarea
            rows="4"
            name="message"
            value={form.message}
            onChange={handleChange}
            placeholder="Type your message..."
            required
          />

          <button type="submit">Send Message</button>
        </form>

        <div className="contact-info">
          <h3>Our Contact Info</h3>
          <p><strong>Email:</strong> alokprakash.net@gmail.com</p>
          <p><strong>Phone No:</strong> 9065834810</p>
          <p><strong>Address:</strong> Jalandhar, Punjab, India</p>
        </div>
      </div>

      <ToastContainer position="top-center" />
    </div>
  );
}
