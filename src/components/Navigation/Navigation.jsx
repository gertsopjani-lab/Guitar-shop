// src/components/Navigation/Navigation.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import "./Navigation.css";

export default function Navigation() {
  const navigate = useNavigate();

  return (
    <div className="navigation-buttons">
      <button className="nav-btn" onClick={() => navigate(-1)}>
        &#8592; Back
      </button>
      <button className="nav-btn" onClick={() => navigate("/")}>
        🏠 Home
      </button>
    </div>
  );
}
