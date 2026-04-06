import React from "react";

function Dashboard({ data }) {
  const dipinjam = data.filter(d => d.status === "dipinjam").length;
  const dikembalikan = data.filter(d => d.status === "dikembalikan").length;

  return (
    <div className="p-4">
      <h1>Selamat Datang Admin/User</h1>
      <h3>Dashboard</h3>

      <div style={{ display: "flex", gap: "20px", marginTop: "20px" }}>
        <div style={{
          padding: "20px",
          backgroundColor: "orange",
          color: "white",
          borderRadius: "10px",
          width: "150px",
          textAlign: "center"
        }}>
          <h4>dipinjam</h4>
          <h2>{dipinjam}</h2>
        </div>

        <div style={{
          padding: "20px",
          backgroundColor: "green",
          color: "white",
          borderRadius: "10px",
          width: "150px",
          textAlign: "center"
        }}>
          <h4>dikembalikan</h4>
          <h2>{dikembalikan}</h2>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;