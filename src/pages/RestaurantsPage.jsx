import { useState } from "react";
import { mockRestaurants } from "../data/mockData";

const STATUS_COLORS = {
  active:    { color: "#16a34a", bg: "#16a34a15", label: "Active" },
  suspended: { color: "#ef4444", bg: "#ef444415", label: "Suspended" },
  pending:   { color: "#f59e0b", bg: "#f59e0b15", label: "Pending approval" },
};

export default function RestaurantsPage() {
  const [restaurants, setRestaurants] = useState(mockRestaurants);
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(null);
  const [commissionEdit, setCommissionEdit] = useState({});

  function updateStatus(id, status) {
    setRestaurants(prev => prev.map(r => r.id === id ? { ...r, status } : r));
    if (selected?.id === id) setSelected(prev => ({ ...prev, status }));
  }

  const shown = restaurants.filter(r => {
    const matchFilter = filter === "all" || r.status === filter;
    const matchSearch = search === "" || r.name.toLowerCase().includes(search.toLowerCase()) || r.city.toLowerCase().includes(search.toLowerCase());
    return matchFilter && matchSearch;
  });

  return (
    <div style={{ display: "grid", gridTemplateColumns: selected ? "1fr 340px" : "1fr", gap: 16 }}>
      {/* List */}
      <div>
        {/* Toolbar */}
        <div style={{ display: "flex", gap: 10, marginBottom: 20, flexWrap: "wrap" }}>
          <input
            value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Search restaurants..."
            style={{
              background: "#111", border: "1px solid #2a2a2a", borderRadius: 10,
              padding: "9px 14px", color: "#fff", fontSize: 13, outline: "none",
              flex: 1, minWidth: 180, fontFamily: "inherit"
            }}
          />
          {["all","active","pending","suspended"].map(f => (
            <button key={f} onClick={() => setFilter(f)} style={{
              background: filter === f ? "#1a1a1a" : "none",
              border: `1px solid ${filter === f ? "#ff6b2b" : "#1e1e1e"}`,
              borderRadius: 8, padding: "8px 14px",
              color: filter === f ? "#ff6b2b" : "#555",
              fontSize: 12, cursor: "pointer", textTransform: "capitalize"
            }}>
              {f === "all" ? `All (${restaurants.length})` : `${f.charAt(0).toUpperCase() + f.slice(1)} (${restaurants.filter(r => r.status === f).length})`}
            </button>
          ))}
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {shown.map(r => {
            const sc = STATUS_COLORS[r.status];
            const isSelected = selected?.id === r.id;
            return (
              <div key={r.id} onClick={() => setSelected(isSelected ? null : r)} style={{
                background: isSelected ? "#141414" : "#111",
                border: `1px solid ${isSelected ? "#ff6b2b44" : "#1a1a1a"}`,
                borderRadius: 12, padding: "14px 18px", cursor: "pointer",
                display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap",
                transition: "all 0.15s"
              }}>
                {/* Logo */}
                <div style={{
                  width: 40, height: 40, borderRadius: 10, flexShrink: 0,
                  background: "#1a1a1a", border: "1px solid #2a2a2a",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  color: "#ff6b2b", fontWeight: 800, fontSize: 13, fontFamily: "'Syne',sans-serif"
                }}>{r.name.substring(0, 2).toUpperCase()}</div>

                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 2 }}>
                    <span style={{ color: "#fff", fontWeight: 600, fontSize: 14 }}>{r.name}</span>
                    <div style={{
                      background: sc.bg, border: `1px solid ${sc.color}33`,
                      borderRadius: 100, padding: "2px 8px",
                      color: sc.color, fontSize: 10, fontWeight: 700
                    }}>{sc.label}</div>
                  </div>
                  <p style={{ color: "#555", fontSize: 12, margin: 0 }}>{r.area}, {r.city} · {r.category} · Joined {r.joinedAt}</p>
                </div>

                <div style={{ display: "flex", gap: 20, flexShrink: 0 }}>
                  <Metric label="Orders" value={r.orders} />
                  <Metric label="Revenue" value={`Ksh ${(r.revenue / 1000).toFixed(0)}k`} />
                  <Metric label="Commission" value={`Ksh ${(r.commission / 1000).toFixed(0)}k`} color="#16a34a" />
                  <Metric label="Rating" value={`⭐ ${r.rating}`} />
                </div>

                {r.status === "pending" && (
                  <div style={{ display: "flex", gap: 8 }} onClick={e => e.stopPropagation()}>
                    <button onClick={() => updateStatus(r.id, "active")} style={{
                      background: "#16a34a22", border: "1px solid #16a34a44",
                      borderRadius: 7, color: "#16a34a", padding: "6px 14px",
                      fontSize: 12, fontWeight: 600, cursor: "pointer"
                    }}>Approve</button>
                    <button onClick={() => updateStatus(r.id, "suspended")} style={{
                      background: "#ef444422", border: "1px solid #ef444444",
                      borderRadius: 7, color: "#ef4444", padding: "6px 14px",
                      fontSize: 12, cursor: "pointer"
                    }}>Reject</button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Detail panel */}
      {selected && (
        <div style={{
          background: "#111", border: "1px solid #1a1a1a",
          borderRadius: 14, padding: "20px", height: "fit-content",
          position: "sticky", top: 88
        }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20 }}>
            <div>
              <h3 style={{ color: "#fff", fontFamily: "'Syne',sans-serif", fontSize: 18, fontWeight: 700, margin: "0 0 4px" }}>{selected.name}</h3>
              <p style={{ color: "#555", fontSize: 13, margin: 0 }}>{selected.area}, {selected.city}</p>
            </div>
            <button onClick={() => setSelected(null)} style={{
              background: "#1a1a1a", border: "1px solid #2a2a2a",
              borderRadius: 8, color: "#666", width: 30, height: 30, cursor: "pointer", fontSize: 14
            }}>✕</button>
          </div>

          <div style={{ marginBottom: 16 }}>
            {[
              ["Owner", selected.owner],
              ["Phone", selected.phone],
              ["Email", selected.email],
              ["Joined", selected.joinedAt],
              ["Category", selected.category],
            ].map(([k, v]) => (
              <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: "1px solid #1a1a1a" }}>
                <span style={{ color: "#555", fontSize: 12 }}>{k}</span>
                <span style={{ color: "#ccc", fontSize: 13 }}>{v}</span>
              </div>
            ))}
          </div>

          {/* Commission rate */}
          <div style={{ background: "#0d0d0d", borderRadius: 10, padding: "12px 14px", marginBottom: 16 }}>
            <p style={{ color: "#555", fontSize: 11, textTransform: "uppercase", letterSpacing: 0.5, margin: "0 0 8px" }}>Commission rate</p>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <input
                type="number" min={5} max={30}
                value={commissionEdit[selected.id] ?? 15}
                onChange={e => setCommissionEdit(p => ({ ...p, [selected.id]: Number(e.target.value) }))}
                style={{
                  width: 70, background: "#141414", border: "1px solid #2a2a2a",
                  borderRadius: 8, padding: "8px 10px", color: "#fff",
                  fontSize: 16, fontWeight: 700, outline: "none", fontFamily: "inherit"
                }}
              />
              <span style={{ color: "#555", fontSize: 14 }}>%</span>
              <button style={{
                marginLeft: "auto", background: "#ff6b2b22", border: "1px solid #ff6b2b44",
                borderRadius: 8, color: "#ff6b2b", padding: "7px 14px",
                fontSize: 12, fontWeight: 600, cursor: "pointer"
              }}>Save</button>
            </div>
          </div>

          {/* Actions */}
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {selected.status === "active" && (
              <button onClick={() => updateStatus(selected.id, "suspended")} style={{
                background: "#2a0a0a", border: "1px solid #4a1a1a",
                borderRadius: 10, color: "#ef4444", padding: "11px",
                fontSize: 13, fontWeight: 600, cursor: "pointer"
              }}>Suspend restaurant</button>
            )}
            {selected.status === "suspended" && (
              <button onClick={() => updateStatus(selected.id, "active")} style={{
                background: "#0a2a0a", border: "1px solid #1a4a1a",
                borderRadius: 10, color: "#16a34a", padding: "11px",
                fontSize: 13, fontWeight: 600, cursor: "pointer"
              }}>Reactivate restaurant</button>
            )}
            {selected.status === "pending" && (
              <>
                <button onClick={() => updateStatus(selected.id, "active")} style={{
                  background: "#16a34a", border: "none",
                  borderRadius: 10, color: "#fff", padding: "11px",
                  fontSize: 13, fontWeight: 600, cursor: "pointer"
                }}>Approve & activate</button>
                <button onClick={() => updateStatus(selected.id, "suspended")} style={{
                  background: "#2a0a0a", border: "1px solid #4a1a1a",
                  borderRadius: 10, color: "#ef4444", padding: "11px",
                  fontSize: 13, cursor: "pointer"
                }}>Reject application</button>
              </>
            )}
          </div>
        </div>
      )}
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
