import React from "react";

function Navbar() {
  return (
    <div
      style={{
        background: "#1e6bd6",
        color: "white",
        padding: "10px 20px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center"
      }}
    >
      <h5>Sistem Perpustakaan Uika</h5>

      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
        
        {/* Avatar Hijau */}
        <div
          style={{
            width: "40px",
            height: "40px",
            borderRadius: "50%",
            backgroundColor: "#22c55e", // hijau
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "white",
            fontWeight: "bold"
          }}
        >
          👤
        </div>

        {/* Nama */}
        <div>
          <b>Kiko</b> <br />
          <small>2212345</small>
        </div>
      </div>
    </div>
  );
}

export default Navbar;