import { useState } from "react";
import { mockRiders } from "../data/mockData";

const STATUS_CFG = {
  available:  { color: "#16a34a", bg: "#16a34a15", label: "Available" },
  delivering: { color: "#3b82f6", bg: "#3b82f615", label: "On delivery" },
  offline:    { color: "#555",    bg: "#55555515", label: "Offline" },
};

export default function RidersPage() {
  const [riders, setRiders] = useState(mockRiders);
  const [filter, setFilter] = useState("all");
  const [selected, setSelected] = useState(null);
  const [showAdd, setShowAdd] = useState(false);
  const [newRider, setNewRider] = useState({ name: "", phone: "", city: "Nairobi", vehicle: "Motorbike" });
  const [saved, setSaved] = useState(false);

  const shown = filter === "all" ? riders : riders.filter(r => r.status === filter);

  const counts = {
    available: riders.filter(r => r.status === "available").length,
    delivering: riders.filter(r => r.status === "delivering").length,
    offline: riders.filter(r => r.status === "offline").length,
  };

  function addRider() {
    if (!newRider.name || !newRider.phone) return;
    const r = {
      id: Date.now(), ...newRider,
      status: "offline", deliveries: 0,
      rating: 0, earnings: 0, joinedAt: "Today", currentOrder: null
    };
    setRiders(prev => [r, ...prev]);
    setNewRider({ name: "", phone: "", city: "Nairobi", vehicle: "Motorbike" });
    setShowAdd(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  return (
    <div>
      {/* Summary row */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12, marginBottom: 24 }}>
        <MiniStat label="Available now" value={counts.available} color="#16a34a" icon="✅" />
        <MiniStat label="On delivery" value={counts.delivering} color="#3b82f6" icon="🛵" />
        <MiniStat label="Offline" value={counts.offline} color="#555" icon="💤" />
      </div>

      {/* Toolbar */}
      <div style={{ display: "flex", gap: 10, marginBottom: 20, flexWrap: "wrap", alignItems: "center" }}>
        <div style={{ display: "flex", gap: 8, flex: 1, flexWrap: "wrap" }}>
          {["all","available","delivering","offline"].map(f => (
            <button key={f} onClick={() => setFilter(f)} style={{
              background: filter === f ? "#1a1a1a" : "none",
              border: `1px solid ${filter === f ? "#ff6b2b" : "#1e1e1e"}`,
              borderRadius: 8, padding: "7px 14px",
              color: filter === f ? "#ff6b2b" : "#555",
              fontSize: 12, cursor: "pointer", textTransform: "capitalize"
            }}>{f === "all" ? `All (${riders.length})` : f}</button>
          ))}
        </div>
        <button onClick={() => setShowAdd(true)} style={{
          background: "#ff6b2b", border: "none", borderRadius: 10,
          color: "#fff", padding: "9px 18px", fontSize: 13,
          fontWeight: 600, cursor: "pointer", flexShrink: 0
        }}>+ Add rider</button>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: selected ? "1fr 320px" : "1fr", gap: 16 }}>
        {/* List */}
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {shown.map(r => {
            const sc = STATUS_CFG[r.status];
            const isSelected = selected?.id === r.id;
            return (
              <div key={r.id} onClick={() => setSelected(isSelected ? null : r)} style={{
                background: isSelected ? "#141414" : "#111",
                border: `1px solid ${isSelected ? "#ff6b2b44" : "#1a1a1a"}`,
                borderRadius: 12, padding: "14px 18px", cursor: "pointer",
                display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap",
                transition: "all 0.15s"
              }}>
                {/* Avatar */}
                <div style={{
                  width: 40, height: 40, borderRadius: "50%", flexShrink: 0,
                  background: "#1a1a1a", border: "1px solid #2a2a2a",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  color: "#ccc", fontWeight: 700, fontSize: 14
                }}>{r.name.split(" ").map(n => n[0]).join("").substring(0,2)}</div>

                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 2 }}>
                    <span style={{ color: "#fff", fontWeight: 600, fontSize: 14 }}>{r.name}</span>
                    <div style={{
                      background: sc.bg, border: `1px solid ${sc.color}33`,
                      borderRadius: 100, padding: "2px 8px",
                      color: sc.color, fontSize: 10, fontWeight: 700
                    }}>{sc.label}</div>
                  </div>
                  <p style={{ color: "#555", fontSize: 12, margin: 0 }}>
                    {r.city} · {r.vehicle} · Joined {r.joinedAt}
                  </p>
                </div>

                <div style={{ display: "flex", gap: 20, flexShrink: 0 }}>
                  <Metric label="Deliveries" value={r.deliveries} />
                  <Metric label="Rating" value={r.rating > 0 ? `⭐ ${r.rating}` : "—"} />
                  <Metric label="Earned" value={r.earnings > 0 ? `Ksh ${(r.earnings/1000).toFixed(0)}k` : "—"} color="#16a34a" />
                </div>
              </div>
            );
          })}
        </div>

        {/* Detail panel */}
        {selected && (
          <div style={{
            background: "#111", border: "1px solid #1a1a1a",
            borderRadius: 14, padding: 20, height: "fit-content",
            position: "sticky", top: 88
          }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20 }}>
              <div>
                <h3 style={{ color: "#fff", fontFamily: "'Syne',sans-serif", fontSize: 18, fontWeight: 700, margin: "0 0 4px" }}>{selected.name}</h3>
                <div style={{
                  display: "inline-flex", alignItems: "center", gap: 6,
                  background: STATUS_CFG[selected.status].bg,
                  border: `1px solid ${STATUS_CFG[selected.status].color}33`,
                  borderRadius: 100, padding: "3px 10px"
                }}>
                  <span style={{ color: STATUS_CFG[selected.status].color, fontSize: 11, fontWeight: 700 }}>
                    {STATUS_CFG[selected.status].label}
                  </span>
                </div>
              </div>
              <button onClick={() => setSelected(null)} style={{
                background: "#1a1a1a", border: "1px solid #2a2a2a",
                borderRadius: 8, color: "#666", width: 30, height: 30, cursor: "pointer", fontSize: 14
              }}>✕</button>
            </div>

            {[
              ["Phone", selected.phone],
              ["City", selected.city],
              ["Vehicle", selected.vehicle],
              ["Total deliveries", selected.deliveries],
              ["Rating", selected.rating > 0 ? `⭐ ${selected.rating}` : "New rider"],
              ["Total earned", selected.earnings > 0 ? `Ksh ${selected.earnings.toLocaleString()}` : "—"],
              ["Current order", selected.currentOrder || "None"],
            ].map(([k, v]) => (
              <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: "1px solid #1a1a1a" }}>
                <span style={{ color: "#555", fontSize: 12 }}>{k}</span>
                <span style={{ color: "#ccc", fontSize: 13 }}>{v}</span>
              </div>
            ))}

            <div style={{ marginTop: 16, display: "flex", flexDirection: "column", gap: 8 }}>
              <button style={{
                background: "#1a1a1a", border: "1px solid #2a2a2a",
                borderRadius: 10, color: "#888", padding: "10px",
                fontSize: 13, cursor: "pointer"
              }}>📱 Send WhatsApp message</button>
              <button style={{
                background: "#2a0a0a", border: "1px solid #4a1a1a",
                borderRadius: 10, color: "#ef4444", padding: "10px",
                fontSize: 13, cursor: "pointer"
              }}>Remove from platform</button>
            </div>
          </div>
        )}
      </div>

      {/* Add rider modal */}
      {showAdd && (
        <div style={{
          position: "fixed", inset: 0, background: "rgba(0,0,0,0.8)",
          backdropFilter: "blur(4px)", zIndex: 200,
          display: "flex", alignItems: "center", justifyContent: "center", padding: 24
        }}>
          <div style={{
            background: "#111", border: "1px solid #2a2a2a",
            borderRadius: 18, padding: 28, width: "100%", maxWidth: 420
          }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
              <h2 style={{ color: "#fff", fontFamily: "'Syne',sans-serif", fontSize: 20, fontWeight: 700, margin: 0 }}>Add new rider</h2>
              <button onClick={() => setShowAdd(false)} style={{
                background: "#1a1a1a", border: "1px solid #2a2a2a",
                borderRadius: 8, color: "#666", width: 32, height: 32, cursor: "pointer", fontSize: 16
              }}>✕</button>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {[["Full name","name","text","e.g. James Otieno"],["Phone number","phone","tel","e.g. 0712 345 678"]].map(([label, key, type, ph]) => (
                <div key={key}>
                  <label style={{ display: "block", color: "#555", fontSize: 12, marginBottom: 6, textTransform: "uppercase", letterSpacing: 0.5 }}>{label}</label>
                  <input value={newRider[key]} onChange={e => setNewRider(p => ({ ...p, [key]: e.target.value }))}
                    type={type} placeholder={ph}
                    style={{ width: "100%", background: "#0d0d0d", border: "1px solid #2a2a2a", borderRadius: 10, padding: "11px 14px", color: "#fff", fontSize: 14, outline: "none", boxSizing: "border-box", fontFamily: "inherit" }}
                  />
                </div>
              ))}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                {[["City","city",["Nairobi","Mombasa","Kisumu","Nakuru"]],["Vehicle","vehicle",["Motorbike","Bicycle","Car"]]].map(([label,key,opts]) => (
                  <div key={key}>
                    <label style={{ display: "block", color: "#555", fontSize: 12, marginBottom: 6, textTransform: "uppercase", letterSpacing: 0.5 }}>{label}</label>
                    <select value={newRider[key]} onChange={e => setNewRider(p => ({ ...p, [key]: e.target.value }))}
                      style={{ width: "100%", background: "#0d0d0d", border: "1px solid #2a2a2a", borderRadius: 10, padding: "11px 14px", color: "#fff", fontSize: 14, outline: "none", boxSizing: "border-box", fontFamily: "inherit" }}>
                      {opts.map(o => <option key={o}>{o}</option>)}
                    </select>
                  </div>
                ))}
              </div>
            </div>
            <div style={{ display: "flex", gap: 10, marginTop: 24 }}>
              <button onClick={() => setShowAdd(false)} style={{
                flex: 1, background: "#1a1a1a", border: "1px solid #2a2a2a",
                borderRadius: 10, color: "#666", padding: "12px", fontSize: 14, cursor: "pointer"
              }}>Cancel</button>
              <button onClick={addRider} style={{
                flex: 2, background: "#ff6b2b", border: "none",
                borderRadius: 10, color: "#fff", padding: "12px",
                fontSize: 14, fontWeight: 600, cursor: "pointer"
              }}>Add rider</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function MiniStat({ label, value, color, icon }) {
  return (
    <div style={{ background: "#111", border: "1px solid #1a1a1a", borderRadius: 12, padding: "14px 18px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
        <span style={{ color, fontSize: 26, fontWeight: 800, fontFamily: "'Syne',sans-serif" }}>{value}</span>
        <span style={{ fontSize: 22 }}>{icon}</span>
      </div>
      <p style={{ color: "#555", fontSize: 11, margin: 0, textTransform: "uppercase", letterSpacing: 0.5 }}>{label}</p>
    </div>
  );
}

function Metric({ label, value, color }) {
  return (
    <div style={{ textAlign: "right" }}>
      <p style={{ color: color || "#fff", fontSize: 14, fontWeight: 700, margin: "0 0 2px" }}>{value}</p>
      <p style={{ color: "#444", fontSize: 11, margin: 0 }}>{label}</p>
    </div>
  );
}
