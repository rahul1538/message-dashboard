// src/pages/Home.js
import React, { useEffect, useState, useCallback } from "react";
import MessageForm from "../components/MessageForm";
import MessageList from "../components/MessageList";
import Header from "../components/Header";
import { fetchMessages } from "../services/api";

export default function Home() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const data = await fetchMessages();
      setMessages(data || []);
    } catch (err) {
      console.error("Fetch messages failed", err);
      alert(err?.message || "Failed to fetch messages");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const handleSent = (newMsg) => {
    // Prepend the new message
    setMessages((prev) => [newMsg, ...prev]);
  };

  return (
    <div style={{ maxWidth: 980, margin: "20px auto", padding: "0 16px" }}>
      <Header />
      <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: 16, marginTop: 20 }}>
        <MessageForm onSent={handleSent} />
        <MessageList messages={messages} onRefresh={load} />
      </div>

      {loading && (
        <div style={{ textAlign: "center", marginTop: 14 }}>Loading messages...</div>
      )}
    </div>
  );
}
