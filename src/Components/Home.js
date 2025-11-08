import React from "react";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  const goToRegister = () => {
    navigate("/register");
  };

  const goToList = () => {
    navigate("/studentsList");
  };

  return (
    <div
      style={{
        height: "100vh",
        background: "linear-gradient(135deg, #6a11cb 0%, #2575fc 100%)",
        color: "white",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <h1
        style={{
          fontSize: "3rem",
          marginBottom: "10px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "15px",
        }}
      >
        <img
          src="image/graduation-hat.png"
          alt="Graduation Hat"
          style={{
            height: "100px",
            width: "100px",
            objectFit: "contain",
          }}
        />
        College Registration System
      </h1>

      <p style={{ fontSize: "1.2rem", marginBottom: "40px" }}>
        Easily register and view students in one place
      </p>

      <div style={{ display: "flex", gap: "20px" }}>
        <button
          onClick={goToRegister}
          style={{
            backgroundColor: "#fff",
            color: "#2575fc",
            padding: "12px 25px",
            border: "none",
            borderRadius: "25px",
            fontSize: "1rem",
            fontWeight: "bold",
            cursor: "pointer",
            transition: "0.3s",
          }}
          onMouseOver={(e) => (e.target.style.backgroundColor = "#f1f1f1")}
          onMouseOut={(e) => (e.target.style.backgroundColor = "#fff")}
        >
          Register Student
        </button>

        <button
          onClick={goToList}
          style={{
            backgroundColor: "transparent",
            color: "white",
            padding: "12px 25px",
            border: "2px solid white",
            borderRadius: "25px",
            fontSize: "1rem",
            fontWeight: "bold",
            cursor: "pointer",
            transition: "0.3s",
          }}
          onMouseOver={(e) => {
            e.target.style.backgroundColor = "white";
            e.target.style.color = "#2575fc";
          }}
          onMouseOut={(e) => {
            e.target.style.backgroundColor = "transparent";
            e.target.style.color = "white";
          }}
        >
          View Students
        </button>
      </div>
    </div>
  );
}
