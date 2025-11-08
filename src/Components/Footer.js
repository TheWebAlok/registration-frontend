import React from "react";
import "./Footer.css"; // ← CSS file import karni zaroori hai

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Left Section */}
        <div className="footer-left">
          <h2>College Portal</h2>
          <p>Empowering Education with Technology</p>
        </div>

        {/* Middle Section */}
        <div className="footer-middle">
          <div className="footer-links">
            <h3>Quick Links</h3>
            <ul>
              <li><a href="/">Home</a></li>
              <li><a href="/register">Registration</a></li>
              <li><a href="/studentsList">Student List</a></li>
              <li><a href="/contact">Contact</a></li>
            </ul>
          </div>

          <div className="footer-contact">
            <h3>Contact</h3>
            <ul>
              <li>Email: alokprakash.net@gmail.com</li>
              <li>Phone: +91 9065834810</li>
              <li>Address: Jalandhar Punjab, India</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} College Portal. All Rights Reserved.
      </div>
    </footer>
  );
}
