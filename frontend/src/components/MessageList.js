// src/components/MessageList.js
import React from "react";

export default function MessageList({ messages, onRefresh }) {
  return (
    <div style={tableWrap}>
      <div style={headingRow}>
        <h3 style={{ margin: 0 }}>Messages Table</h3>
        <div>
          <button onClick={onRefresh} style={refreshBtn}>
            Refresh
          </button>
        </div>
      </div>

      <div style={{ overflowX: "auto" }}>
        <table style={tableStyle}>
          <thead>
            <tr>
              <th>From</th>
              <th>To</th>
              <th>Message</th>
              <th>Status</th>
              <th>Date & Time</th>
            </tr>
          </thead>
          <tbody>
            {(!messages || messages.length === 0) && (
              <tr>
                <td colSpan="5" style={{ textAlign: "center", padding: 20 }}>
                  No messages yet
                </td>
              </tr>
            )}
            {messages &&
              messages.map((m) => (
                <tr key={m._id}>
                  <td>{m.from}</td>
                  <td>{m.to}</td>
                  <td style={{ maxWidth: 420, whiteSpace: "pre-wrap" }}>
                    {m.body}
                  </td>
                  <td>{m.status || m.twilioSid ? "sent" : "queued"}</td>
                  <td>{new Date(m.createdAt).toLocaleString()}</td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const tableWrap = {
  marginTop: 16,
  background: "#fff",
  padding: 16,
  borderRadius: 8,
  boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
};

const headingRow = {
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  marginBottom: 12,
};

const refreshBtn = {
  padding: "8px 12px",
  borderRadius: 6,
  border: "1px solid #ddd",
  background: "#fff",
  cursor: "pointer",
};

const tableStyle = {
  width: "100%",
  borderCollapse: "collapse",
};

tableStyle.th = { textAlign: "left", padding: "8px 12px", borderBottom: "1px solid #eee" };
tableStyle.td = { padding: "8px 12px", borderBottom: "1px solid #f6f6f6" };