// src/components/MessageForm.js
import React, { useState } from "react";
import { sendMessage } from "../services/api";

export default function MessageForm({ onSent }) {
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [body, setBody] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    if (!from || !to || !body) {
      return alert("Please fill from, to and message body.");
    }
    setLoading(true);
    try {
      const payload = { from, to, body };
      const result = await sendMessage(payload);
      // result.data contains saved message (based on your backend)
      onSent && onSent(result.data || result);
      setFrom("");
      setTo("");
      setBody("");
      alert("Message sent ✔");
    } catch (err) {
      console.error(err);
      const msg =
        err?.response?.data?.error || err?.message || "Failed to send message";
      alert(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={submit} style={formStyle}>
      <div style={rowStyle}>
        <input
          placeholder="From (Twilio number e.g. +1775... )"
          value={from}
          onChange={(e) => setFrom(e.target.value)}
          style={inputStyle}
        />
        <input
          placeholder="To (Recipient e.g. +919...)"
          value={to}
          onChange={(e) => setTo(e.target.value)}
          style={inputStyle}
        />
      </div>
      <textarea
        placeholder="Message body"
        value={body}
        onChange={(e) => setBody(e.target.value)}
        rows={4}
        style={textareaStyle}
      />
      <div style={{ textAlign: "right" }}>
        <button type="submit" disabled={loading} style={btnStyle}>
          {loading ? "Sending..." : "Send SMS"}
        </button>
      </div>
    </form>
  );
}

const formStyle = {
  background: "#fff",
  padding: 16,
  borderRadius: 8,
  boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
};

const rowStyle = { display: "flex", gap: 12, marginBottom: 12 };

const inputStyle = {
  flex: 1,
  padding: "10px 12px",
  border: "1px solid #ddd",
  borderRadius: 6,
};

const textareaStyle = {
  width: "100%",
  padding: 12,
  border: "1px solid #ddd",
  borderRadius: 6,
  marginBottom: 12,
};

const btnStyle = {
  padding: "10px 16px",
  background: "#2563eb",
  color: "#fff",
  border: "none",
  borderRadius: 6,
  cursor: "pointer",
};