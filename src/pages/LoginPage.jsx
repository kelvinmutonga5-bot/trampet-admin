import { useState } from "react";

export default function LoginPage({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  function handleLogin() {
    if (!email || !password) return;
    setLoading(true);
    setTimeout(() => { setLoading(false); onLogin(); }, 1200);
  }

  return (
    <div style={{
      minHeight: "100vh", background: "#080808",
      display: "flex", alignItems: "center", justifyContent: "center", padding: 24
    }}>
      <div style={{ width: "100%", maxWidth: 380, textAlign: "center" }}>
        <div style={{
          width: 52, height: 52, borderRadius: 14, margin: "0 auto 12px",
          background: "linear-gradient(135deg, #ff6b2b, #ff3d00)",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 22, fontWeight: 800, color: "#fff", fontFamily: "'Syne',sans-serif"
        }}>T</div>
        <h1 style={{ fontFamily: "'Syne',sans-serif", fontSize: 26, fontWeight: 800, color: "#fff", margin: "0 0 4px" }}>trampet</h1>
        <p style={{ color: "#ff6b2b", fontSize: 12, fontWeight: 600, margin: "0 0 32px", textTransform: "uppercase", letterSpacing: 1 }}>Admin console</p>

        <div style={{ background: "#111", border: "1px solid #1e1e1e", borderRadius: 18, padding: "28px 24px" }}>
          <h2 style={{ color: "#fff", fontFamily: "'Syne',sans-serif", fontSize: 18, fontWeight: 700, margin: "0 0 22px", textAlign: "left" }}>Admin sign in</h2>
          {[["Email", email, setEmail, "admin@trampet.co.ke", "email"],
            ["Password", password, setPassword, "••••••••", "password"]].map(([label, val, setter, ph, type]) => (
            <div key={label} style={{ marginBottom: 14 }}>
              <label style={{ display: "block", color: "#555", fontSize: 11, marginBottom: 6, textTransform: "uppercase", letterSpacing: 0.5, textAlign: "left" }}>{label}</label>
              <input value={val} onChange={e => setter(e.target.value)} type={type} placeholder={ph}
                onKeyDown={e => e.key === "Enter" && handleLogin()}
                style={{ width: "100%", background: "#0d0d0d", border: "1px solid #2a2a2a", borderRadius: 10, padding: "11px 14px", color: "#fff", fontSize: 14, outline: "none", boxSizing: "border-box", fontFamily: "inherit" }} />
            </div>
          ))}
          <button onClick={handleLogin} disabled={loading} style={{
            width: "100%", background: loading ? "#2a2a2a" : "#ff6b2b",
            border: "none", borderRadius: 12, padding: "13px",
            color: "#fff", fontSize: 15, fontWeight: 700, cursor: loading ? "not-allowed" : "pointer", marginTop: 8
          }}>{loading ? "Signing in..." : "Sign in to console"}</button>
          <p style={{ color: "#333", fontSize: 12, marginTop: 14 }}>Demo: enter any email + password</p>
        </div>
      </div>
    </div>
  );
}
