// src/components/Header.js
import React from "react";

export default function Header() {
  return (
    <header style={headerStyle}>
      <div style={{ fontWeight: 700, fontSize: 18 }}> SMS Dashboard</div>
      <div style={{ fontSize: 13, opacity: 0.8 }}></div>
    </header>
  );
}

const headerStyle = {
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  padding: "12px 20px",
  borderBottom: "1px solid #eee",
  background: "#fff",
};