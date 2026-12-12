import { useState } from "react";

export default function ChatTest() {
  const [message, setMessage] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);

  async function sendMessage(e) {
    e.preventDefault();

    if (!message.trim()) return;

    setLoading(true);
    setAnswer("");

    try {
      const response = await fetch("http://localhost:5000/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Noe gikk galt.");
      }

      setAnswer(data.answer);
    } catch (error) {
      setAnswer("Feil: " + error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{ maxWidth: 600, margin: "60px auto", padding: 20 }}>
      <h1>Boligvelgeren AI – Test</h1>

      <form onSubmit={sendMessage}>
        <input
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Spør om boligprosjektene..."
          style={{ width: "75%", padding: 12 }}
        />

        <button type="submit" disabled={loading}>
          {loading ? "Tenker..." : "Send"}
        </button>
      </form>

      {answer && (
        <div
          style={{
            marginTop: 25,
            padding: 15,
            background: "#eee",
            color: "#111",
          }}
        >
          <strong>AI-assistenten:</strong>
          <p>{answer}</p>
        </div>
      )}
    </div>
  );
}
