import { useState } from "react";

export default function Home() {
  const [number, setNumber] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    if (!number.startsWith("+")) {
      setMessage("⚠️ Nomor harus diawali + (contoh: +628123456789)");
      setLoading(false);
      return;
    }

    try {
      const res = await fetch("/api/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ number })
      });
      const json = await res.json();
      if (res.ok) {
        setMessage("✅ Banding berhasil dikirim.");
        setNumber("");
      } else {
        setMessage("❌ Gagal: " + (json.error || "unknown"));
      }
    } catch (err) {
      setMessage("❌ Error: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: 600, margin: "50px auto", fontFamily: "Arial, sans-serif" }}>
      <h1>Kirim Banding WhatsApp</h1>
      <form onSubmit={handleSubmit}>
        <input
          value={number}
          onChange={(e) => setNumber(e.target.value)}
          placeholder="+628123456789"
          style={{ width: "100%", padding: 10, marginBottom: 10 }}
        />
        <button type="submit" disabled={loading} style={{ padding: 10 }}>
          {loading ? "Mengirim..." : "Kirim Banding"}
        </button>
      </form>
      {message && <p>{message}</p>}
    </div>
  );
}
