import db from "@/lib/db";
import { notFound } from "next/navigation";

export default async function PastePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const paste = db
    .prepare("SELECT content, expiresAt FROM pastes WHERE id = ?")
    .get(id) as { content: string; expiresAt: number | null } | undefined;

  if (!paste) notFound();

  if (paste.expiresAt && Date.now() > paste.expiresAt) {
    notFound();
  }

  const pasteUrl = `http://localhost:3000/p/${id}`;

  return (
    <main
      style={{
        minHeight: "100vh",
        background: "#f5f5f5",
        padding: 40,
      }}
    >
      <div
        style={{
          maxWidth: 800,
          margin: "0 auto",
          background: "#fff",
          padding: 30,
          borderRadius: 8,
          boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
        }}
      >
        <h1 style={{ marginBottom: 10 }}>Your Paste</h1>

        {/* Link + Copy Button */}
        <div
          style={{
            display: "flex",
            gap: 10,
            marginBottom: 15,
          }}
        >
          <input
            value={pasteUrl}
            readOnly
            style={{
              flex: 1,
              padding: 10,
              borderRadius: 6,
              border: "1px solid #ccc",
              fontSize: 14,
            }}
          />

          <button
            onClick={() => {
              navigator.clipboard.writeText(pasteUrl);
              alert("Link copied to clipboard!");
            }}
            style={{
              padding: "10px 16px",
              background: "#16a34a",
              color: "#fff",
              border: "none",
              borderRadius: 6,
              cursor: "pointer",
              fontSize: 14,
            }}
          >
            Copy Link
          </button>
        </div>

        {/* Paste Content */}
        <pre
          style={{
            whiteSpace: "pre-wrap",
            background: "#111",
            color: "#0f0",
            padding: 20,
            borderRadius: 6,
            fontSize: 14,
          }}
        >
          {paste.content}
        </pre>
      </div>
    </main>
  );
}
