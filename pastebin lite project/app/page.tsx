"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function HomePage() {
  const [content, setContent] = useState("");
  const [expiry, setExpiry] = useState("60"); // minutes
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function createPaste() {
    if (!content.trim()) {
      alert("Paste cannot be empty");
      return;
    }

    setLoading(true);

    const res = await fetch("/api/pastes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        content,
        expiryMinutes: Number(expiry),
      }),
    });

    if (!res.ok) {
      alert("Failed to create paste");
      setLoading(false);
      return;
    }

    const data = await res.json();
    router.push(`/p/${data.id}`);
  }

  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#f5f5f5",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: 600,
          background: "#fff",
          padding: 30,
          borderRadius: 8,
          boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
        }}
      >
        <h1 style={{ marginBottom: 15, textAlign: "center" }}>
          Pastebin Lite
        </h1>

        <textarea
          rows={10}
          placeholder="Paste your text here..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          style={{
            width: "100%",
            padding: 12,
            fontSize: 14,
            borderRadius: 6,
            border: "1px solid #ccc",
            resize: "vertical",
          }}
        />

        {/* Expiry Dropdown */}
        <select
          value={expiry}
          onChange={(e) => setExpiry(e.target.value)}
          style={{
            marginTop: 12,
            width: "100%",
            padding: 10,
            borderRadius: 6,
            border: "1px solid #ccc",
            fontSize: 14,
          }}
        >
          <option value="10">Expire in 10 minutes</option>
          <option value="60">Expire in 1 hour</option>
          <option value="1440">Expire in 1 day</option>
          <option value="10080">Expire in 7 days</option>
        </select>

        <button
          onClick={createPaste}
          disabled={loading}
          style={{
            marginTop: 15,
            width: "100%",
            padding: 12,
            background: "#2563eb",
            color: "#fff",
            border: "none",
            borderRadius: 6,
            fontSize: 16,
            cursor: "pointer",
            opacity: loading ? 0.7 : 1,
          }}
        >
          {loading ? "Creating..." : "Create Paste"}
        </button>
      </div>
    </main>
  );
}
