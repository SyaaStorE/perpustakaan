import React, { useState } from "react";
import { Link } from "react-router-dom";

function Sidebar() {
  const [open, setOpen] = useState(true);

  return (
    <div
      style={{
        width: open ? "200px" : "60px",
        background: "#1f2933",
        color: "white",
        height: "100vh",
        padding: "20px 10px",
        transition: "0.3s"
      }}
    >
      {/* Header Menu + Hamburger */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "10px",
          marginBottom: "20px"
        }}
      >
        {/* Hamburger */}
        <button
          onClick={() => setOpen(!open)}
          style={{
            background: "none",
            border: "none",
            color: "white",
            fontSize: "20px",
            cursor: "pointer"
          }}
        >
          ☰
        </button>

        {/* Teks Menu (hilang kalau collapse) */}
        {open && <h5 style={{ margin: 0 }}>Menu</h5>}
      </div>

      <ul style={{ listStyle: "none", padding: "0" }}>
        <li>
          <Link to="/" style={{ color: "white" }}>
            {open ? "Dashboard" : "🏠"}
          </Link>
        </li>

        <li>
          <Link to="/peminjaman" style={{ color: "white" }}>
            {open ? "Peminjaman" : "📚"}
          </Link>
        </li>

        <li>
          <Link to="/user" style={{ color: "white" }}>
            {open ? "User" : "👤"}
          </Link>
        </li>
      </ul>
    </div>
  );
}

export default Sidebar;