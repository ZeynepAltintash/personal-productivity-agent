import { useEffect, useState } from "react";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000";

export default function App() {
  const [health, setHealth] = useState("checking");

  useEffect(() => {
    fetch(`${API_BASE_URL}/health`)
      .then((res) => {
        if (!res.ok) {
          throw new Error("Backend is not healthy");
        }
        return res.json();
      })
      .then(() => setHealth("ok"))
      .catch(() => setHealth("unreachable"));
  }, []);

  return (
    <main style={{ fontFamily: "Arial, sans-serif", maxWidth: 800, margin: "2rem auto" }}>
      <h1>Personal Productivity Agent</h1>
      <p>Frontend service is running.</p>
      <p>
        Backend API base URL: <code>{API_BASE_URL}</code>
      </p>
      <p>
        Health endpoint: <code>{API_BASE_URL}/health</code>
      </p>
      <p>
        Backend status: <strong>{health}</strong>
      </p>
    </main>
  );
}
