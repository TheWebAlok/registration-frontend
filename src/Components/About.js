import React from "react";
import "./About.css";

export default function About() {
  return (
    <div className="about-container">
      <h1>About College Registration System</h1>
      <p className="about-intro">
        The <strong>College Registration System</strong> is designed to simplify and digitize 
        the student admission process. It provides an easy-to-use platform where students can 
        register online and administrators can manage student data efficiently.
      </p>

      <div className="about-sections">
        <div className="about-card">
          <h3>  <img
          src="image/education.png"
          alt="Graduation Hat"
          style={{
            height: "40px",
            width: "40px",
            objectFit: "contain",
          }}
        /> Our Mission</h3>
          <p>
            To make the admission process seamless and paperless by providing a digital 
            solution that connects students and institutions.
          </p>
        </div>

        <div className="about-card">
          <h3><img
          src="image/light-bulb.png"
          alt="Graduation Hat"
          style={{
            height: "40px",
            width: "40px",
            objectFit: "contain",
          }}
        /> Our Vision</h3>
          <p>
            Empower educational institutions with technology to ensure transparency, 
            accuracy, and accessibility for all.
          </p>
        </div>

        <div className="about-card">
          <h3><img
          src="image/setting.png"
          alt="Graduation Hat"
          style={{
            height: "40px",
            width: "40px",
            objectFit: "contain",
          }}
        /> Key Features</h3>
          <ul>
            <li>Online student registration</li>
            <li>Real-time data storage</li>
            <li>Admin dashboard for student management</li>
            <li>Secure and user-friendly interface</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
