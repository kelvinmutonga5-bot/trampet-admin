const LINKS = [
  { id: "overview",     icon: "⚡", label: "Overview" },
  { id: "restaurants",  icon: "🍽️", label: "Restaurants" },
  { id: "riders",       icon: "🛵", label: "Riders" },
  { id: "orders",       icon: "📋", label: "All Orders" },
  { id: "payouts",      icon: "💰", label: "Payouts" },
];

export default function Sidebar({ page, onNavigate, open, onToggle }) {
  return (
    <div style={{
      position: "fixed", top: 0, left: 0, bottom: 0,
      width: open ? 240 : 72,
      background: "#0d0d0d", borderRight: "1px solid #1a1a1a",
      transition: "width 0.3s ease", overflow: "hidden",
      zIndex: 100, display: "flex", flexDirection: "column"
    }}>
      {/* Logo */}
      <div style={{
        height: 60, display: "flex", alignItems: "center",
        padding: "0 16px", borderBottom: "1px solid #1a1a1a", gap: 12, flexShrink: 0
      }}>
        <div style={{
          width: 38, height: 38, borderRadius: 10, flexShrink: 0,
          background: "linear-gradient(135deg, #ff6b2b, #ff3d00)",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontWeight: 800, fontSize: 16, color: "#fff", fontFamily: "'Syne',sans-serif"
        }}>T</div>
        {open && (
          <div>
            <p style={{ color: "#fff", fontWeight: 800, fontSize: 15, fontFamily: "'Syne',sans-serif", margin: 0 }}>trampet</p>
            <p style={{ color: "#ff6b2b", fontSize: 11, margin: 0, fontWeight: 600 }}>Admin console</p>
          </div>
        )}
        <button onClick={onToggle} style={{
          marginLeft: "auto", background: "none", border: "none",
          color: "#444", cursor: "pointer", fontSize: 16, flexShrink: 0
        }}>{open ? "◀" : "▶"}</button>
      </div>

      {/* Nav */}
      <nav style={{ padding: "12px 8px", flex: 1 }}>
        {LINKS.map(link => (
          <button key={link.id} onClick={() => onNavigate(link.id)} style={{
            width: "100%", display: "flex", alignItems: "center",
            gap: 12, padding: "11px 12px", borderRadius: 10,
            background: page === link.id ? "#1a1a1a" : "none",
            border: `1px solid ${page === link.id ? "#2a2a2a" : "transparent"}`,
            cursor: "pointer", marginBottom: 4, transition: "all 0.15s"
          }}>
            <span style={{ fontSize: 18, flexShrink: 0 }}>{link.icon}</span>
            {open && (
              <span style={{
                color: page === link.id ? "#fff" : "#666",
                fontSize: 14, fontWeight: page === link.id ? 600 : 400,
                whiteSpace: "nowrap"
              }}>{link.label}</span>
            )}
          </button>
        ))}
      </nav>

      {open && (
        <div style={{ padding: 16, borderTop: "1px solid #1a1a1a", flexShrink: 0 }}>
          <div style={{ background: "#141414", border: "1px solid #1e1e1e", borderRadius: 10, padding: 12 }}>
            <p style={{ color: "#555", fontSize: 11, margin: "0 0 4px" }}>Logged in as</p>
            <p style={{ color: "#ccc", fontSize: 13, fontWeight: 600, margin: "0 0 2px" }}>Admin User</p>
            <p style={{ color: "#444", fontSize: 11, margin: 0 }}>admin@trampet.co.ke</p>
          </div>
        </div>
      )}
    </div>
  );
}
