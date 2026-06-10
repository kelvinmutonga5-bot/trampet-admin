import { useState } from "react";
import { mockRestaurants, mockRiders, mockOrders, platformStats } from "./data/mockData";

const API = import.meta.env.VITE_API_URL || "http://localhost:4000";

export default function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [page, setPage] = useState("overview");
  const [sidebarOpen, setSidebarOpen] = useState(true);

  if (!loggedIn) return <Login onLogin={() => setLoggedIn(true)} />;

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "#f8fafc" }}>
      {/* Sidebar */}
      <div style={{ width: sidebarOpen ? 220 : 64, background: "white", borderRight: "1px solid #e2e8f0", position: "fixed", top: 0, left: 0, bottom: 0, transition: "width 0.3s", overflow: "hidden", display: "flex", flexDirection: "column", zIndex: 100 }}>
        <div style={{ padding: "16px", borderBottom: "1px solid #f1f5f9", display: "flex", alignItems: "center", gap: 10, height: 60 }}>
          <div style={{ width: 36, height: 36, borderRadius: 10, background: "#2563eb", display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontWeight: 800, fontSize: 15, flexShrink: 0 }}>T</div>
          {sidebarOpen && <div><p style={{ fontWeight: 700, fontSize: 14, color: "#0f172a", margin: 0 }}>trampet</p><p style={{ color: "#2563eb", fontSize: 11, margin: 0, fontWeight: 600 }}>Admin</p></div>}
          <button onClick={() => setSidebarOpen(p => !p)} style={{ marginLeft: "auto", background: "none", border: "none", color: "#94a3b8", cursor: "pointer", fontSize: 16, flexShrink: 0 }}>{sidebarOpen ? "◀" : "▶"}</button>
        </div>
        <nav style={{ padding: "12px 8px", flex: 1 }}>
          {[["overview","⚡","Overview"],["restaurants","🍽️","Restaurants"],["riders","🛵","Riders"],["orders","📋","Orders"],["payouts","💰","Payouts"]].map(([id, icon, label]) => (
            <button key={id} onClick={() => setPage(id)} style={{ width: "100%", display: "flex", alignItems: "center", gap: 10, padding: "10px 12px", borderRadius: 10, background: page === id ? "#eff6ff" : "none", border: "none", cursor: "pointer", marginBottom: 2, color: page === id ? "#2563eb" : "#64748b" }}>
              <span style={{ fontSize: 18, flexShrink: 0 }}>{icon}</span>
              {sidebarOpen && <span style={{ fontSize: 14, fontWeight: page === id ? 600 : 400, whiteSpace: "nowrap" }}>{label}</span>}
            </button>
          ))}
        </nav>
        {sidebarOpen && (
          <div style={{ padding: "14px 16px", borderTop: "1px solid #f1f5f9" }}>
            <div style={{ background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: 10, padding: "10px 12px" }}>
              <p style={{ color: "#64748b", fontSize: 11, margin: "0 0 2px" }}>Logged in as</p>
              <p style={{ fontWeight: 600, fontSize: 13, color: "#0f172a", margin: 0 }}>Admin</p>
            </div>
          </div>
        )}
      </div>

      {/* Main */}
      <div style={{ marginLeft: sidebarOpen ? 220 : 64, flex: 1, transition: "margin-left 0.3s" }}>
        <div style={{ background: "white", borderBottom: "1px solid #e2e8f0", padding: "0 28px", height: 60, display: "flex", alignItems: "center", justifyContent: "space-between", position: "sticky", top: 0, zIndex: 50 }}>
          <h1 style={{ fontSize: 17, fontWeight: 700, color: "#0f172a" }}>
            {page === "overview" && "Platform Overview"}
            {page === "restaurants" && "Restaurants"}
            {page === "riders" && "Riders"}
            {page === "orders" && "All Orders"}
            {page === "payouts" && "Payouts"}
          </h1>
          <div style={{ display: "flex", alignItems: "center", gap: 8, background: "#f0fdf4", border: "1px solid #bbf7d0", borderRadius: 8, padding: "5px 12px" }}>
            <div style={{ width: 7, height: 7, borderRadius: "50%", background: "#16a34a" }} />
            <span style={{ color: "#15803d", fontSize: 12, fontWeight: 600 }}>Platform live</span>
          </div>
        </div>
        <div style={{ padding: 28 }}>
          {page === "overview" && <Overview onNavigate={setPage} />}
          {page === "restaurants" && <Restaurants />}
          {page === "riders" && <Riders />}
          {page === "orders" && <Orders />}
          {page === "payouts" && <Payouts />}
        </div>
      </div>
    </div>
  );
}

function Overview({ onNavigate }) {
  const [period, setPeriod] = useState("today");
  const data = platformStats[period];
  const maxRev = Math.max(...platformStats.dailyRevenue.map(d => d.revenue));
  const activeOrders = mockOrders.filter(o => ["preparing","ready","delivering"].includes(o.status));
  const pending = mockRestaurants.filter(r => r.status === "pending").length;

  return (
    <div>
      {pending > 0 && (
        <div onClick={() => onNavigate("restaurants")} style={{ background: "#fffbeb", border: "1px solid #fde68a", borderRadius: 12, padding: "12px 18px", marginBottom: 20, display: "flex", alignItems: "center", gap: 12, cursor: "pointer" }}>
          <span style={{ fontSize: 18 }}>⚠️</span>
          <span style={{ color: "#92400e", fontSize: 14 }}><strong>{pending} restaurant{pending > 1 ? "s" : ""}</strong> waiting for approval</span>
          <span style={{ marginLeft: "auto", color: "#d97706", fontSize: 13 }}>Review →</span>
        </div>
      )}

      <div style={{ display: "flex", gap: 4, marginBottom: 24, background: "#f1f5f9", padding: 4, borderRadius: 10, width: "fit-content" }}>
        {[["today","Today"],["week","This week"],["month","This month"]].map(([val, label]) => (
          <button key={val} onClick={() => setPeriod(val)} style={{ padding: "7px 18px", borderRadius: 8, border: "none", background: period === val ? "white" : "none", color: period === val ? "#0f172a" : "#64748b", fontSize: 13, fontWeight: period === val ? 600 : 400, cursor: "pointer", boxShadow: period === val ? "0 1px 3px rgba(0,0,0,0.08)" : "none" }}>{label}</button>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 14, marginBottom: 14 }}>
        {[["Revenue", `Ksh ${data.revenue.toLocaleString()}`, "#2563eb", "💰"],["Commission", `Ksh ${data.commission.toLocaleString()}`, "#16a34a", "🏦"],["Orders", data.orders, "#7c3aed", "📋"]].map(([label, val, color, icon]) => (
          <StatCard key={label} label={label} value={val} color={color} icon={icon} />
        ))}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 14, marginBottom: 24 }}>
        {[["Deliveries", data.deliveries, "#0891b2", "🛵"],["New restaurants", data.newRestaurants, "#d97706", "🍽️"],["Active riders", data.activeRiders, "#dc2626", "👤"]].map(([label, val, color, icon]) => (
          <StatCard key={label} label={label} value={val} color={color} icon={icon} />
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 20 }}>
        <div style={{ background: "white", border: "1px solid #e2e8f0", borderRadius: 14, padding: "20px 22px" }}>
          <h3 style={{ fontSize: 15, fontWeight: 700, color: "#0f172a", margin: "0 0 20px" }}>Revenue this week</h3>
          <div style={{ display: "flex", alignItems: "flex-end", gap: 6, height: 120 }}>
            {platformStats.dailyRevenue.map((d, i) => {
              const h = (d.revenue / maxRev) * 100;
              const isToday = i === new Date().getDay() - 1;
              return (
                <div key={d.day} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 6, height: "100%" }}>
                  <div style={{ flex: 1, display: "flex", alignItems: "flex-end", width: "100%" }}>
                    <div style={{ width: "100%", height: `${h}%`, minHeight: 4, background: isToday ? "#2563eb" : "#bfdbfe", borderRadius: "4px 4px 0 0" }} />
                  </div>
                  <span style={{ color: isToday ? "#2563eb" : "#94a3b8", fontSize: 11 }}>{d.day}</span>
                </div>
              );
            })}
          </div>
        </div>
        <div style={{ background: "white", border: "1px solid #e2e8f0", borderRadius: 14, padding: "20px 22px" }}>
          <h3 style={{ fontSize: 15, fontWeight: 700, color: "#0f172a", margin: "0 0 16px" }}>Revenue by city</h3>
          {platformStats.revenueByCity.map((c, i) => {
            const max = Math.max(...platformStats.revenueByCity.map(x => x.revenue));
            const colors = ["#2563eb","#7c3aed","#16a34a"];
            return (
              <div key={c.city} style={{ marginBottom: 14 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
                  <span style={{ fontSize: 13, color: "#374151" }}>{c.city}</span>
                  <span style={{ fontSize: 13, fontWeight: 600, color: "#0f172a" }}>Ksh {(c.revenue/1000).toFixed(0)}k</span>
                </div>
                <div style={{ background: "#f1f5f9", borderRadius: 4, height: 6 }}>
                  <div style={{ width: `${(c.revenue/max)*100}%`, height: "100%", background: colors[i], borderRadius: 4 }} />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div style={{ background: "white", border: "1px solid #e2e8f0", borderRadius: 14, overflow: "hidden" }}>
        <div style={{ padding: "16px 20px", borderBottom: "1px solid #f1f5f9", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <h3 style={{ fontSize: 15, fontWeight: 700, color: "#0f172a", margin: 0 }}>Live orders <span style={{ color: "#2563eb" }}>({activeOrders.length})</span></h3>
          <button onClick={() => onNavigate("orders")} style={{ background: "none", border: "1px solid #e2e8f0", borderRadius: 8, color: "#64748b", fontSize: 12, padding: "5px 12px", cursor: "pointer" }}>View all</button>
        </div>
        {activeOrders.length === 0 ? (
          <p style={{ padding: "24px", textAlign: "center", color: "#94a3b8", fontSize: 14 }}>No active orders right now</p>
        ) : activeOrders.map((o, i, arr) => {
          const colors = { preparing: "#2563eb", ready: "#7c3aed", delivering: "#16a34a" };
          const labels = { preparing: "Preparing", ready: "Ready", delivering: "Delivering" };
          return (
            <div key={o.id} style={{ padding: "12px 20px", borderBottom: i < arr.length - 1 ? "1px solid #f1f5f9" : "none", display: "flex", alignItems: "center", gap: 14 }}>
              <span style={{ background: `${colors[o.status]}15`, color: colors[o.status], borderRadius: 100, padding: "3px 10px", fontSize: 11, fontWeight: 700, border: `1px solid ${colors[o.status]}33` }}>{labels[o.status]}</span>
              <span style={{ color: "#2563eb", fontSize: 12, fontFamily: "monospace", fontWeight: 600 }}>{o.id}</span>
              <span style={{ color: "#374151", fontSize: 13, flex: 1 }}>{o.restaurant}</span>
              <span style={{ color: "#64748b", fontSize: 13 }}>{o.customer}</span>
              <span style={{ fontWeight: 700, fontSize: 13, color: "#0f172a" }}>Ksh {o.total.toLocaleString()}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function StatCard({ label, value, color, icon }) {
  return (
    <div style={{ background: "white", border: "1px solid #e2e8f0", borderRadius: 14, padding: "18px 20px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 }}>
        <p style={{ color: "#64748b", fontSize: 13, margin: 0 }}>{label}</p>
        <span style={{ fontSize: 20 }}>{icon}</span>
      </div>
      <p style={{ color, fontSize: 24, fontWeight: 800, margin: 0 }}>{value}</p>
    </div>
  );
}

function Restaurants() {
  const [restaurants, setRestaurants] = useState(mockRestaurants);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [selected, setSelected] = useState(null);

  const shown = restaurants.filter(r => {
    const ms = filter === "all" || r.status === filter;
    const mq = !search || r.name.toLowerCase().includes(search.toLowerCase()) || r.city.toLowerCase().includes(search.toLowerCase());
    return ms && mq;
  });

  const statusCfg = { active: { color: "#16a34a", bg: "#f0fdf4", label: "Active" }, pending: { color: "#d97706", bg: "#fffbeb", label: "Pending" }, suspended: { color: "#dc2626", bg: "#fef2f2", label: "Suspended" } };

  function updateStatus(id, status) {
    setRestaurants(p => p.map(r => r.id === id ? { ...r, status } : r));
    if (selected?.id === id) setSelected(p => ({ ...p, status }));
  }

  return (
    <div style={{ display: "grid", gridTemplateColumns: selected ? "1fr 320px" : "1fr", gap: 20 }}>
      <div>
        <div style={{ display: "flex", gap: 10, marginBottom: 20, flexWrap: "wrap" }}>
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search restaurants..." style={{ flex: 1, minWidth: 200, padding: "9px 14px", border: "1px solid #e2e8f0", borderRadius: 10, fontSize: 13, outline: "none" }} />
          {["all","active","pending","suspended"].map(f => (
            <button key={f} onClick={() => setFilter(f)} style={{ padding: "8px 14px", borderRadius: 8, border: "1px solid", borderColor: filter === f ? "#2563eb" : "#e2e8f0", background: filter === f ? "#eff6ff" : "white", color: filter === f ? "#2563eb" : "#64748b", fontSize: 12, cursor: "pointer", textTransform: "capitalize" }}>
              {f === "all" ? `All (${restaurants.length})` : `${f} (${restaurants.filter(r=>r.status===f).length})`}
            </button>
          ))}
        </div>
        <div style={{ background: "white", border: "1px solid #e2e8f0", borderRadius: 14, overflow: "hidden" }}>
          {shown.map((r, i, arr) => {
            const s = statusCfg[r.status];
            return (
              <div key={r.id} onClick={() => setSelected(selected?.id === r.id ? null : r)} style={{ padding: "14px 18px", borderBottom: i < arr.length - 1 ? "1px solid #f1f5f9" : "none", display: "flex", alignItems: "center", gap: 14, cursor: "pointer", background: selected?.id === r.id ? "#f8fafc" : "white" }}>
                <div style={{ width: 40, height: 40, borderRadius: 10, background: "#eff6ff", display: "flex", alignItems: "center", justifyContent: "center", color: "#2563eb", fontWeight: 700, fontSize: 13, flexShrink: 0 }}>{r.name.substring(0,2)}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <span style={{ fontWeight: 600, fontSize: 14, color: "#0f172a" }}>{r.name}</span>
                    <span style={{ background: s.bg, color: s.color, borderRadius: 100, padding: "2px 8px", fontSize: 11, fontWeight: 600 }}>{s.label}</span>
                  </div>
                  <p style={{ color: "#64748b", fontSize: 12, margin: "2px 0 0" }}>{r.area}, {r.city} · {r.category} · Joined {r.joinedAt}</p>
                </div>
                <div style={{ display: "flex", gap: 20 }}>
                  {[["Orders", r.orders], ["Revenue", `Ksh ${(r.revenue/1000).toFixed(0)}k`], ["⭐", r.rating]].map(([k, v]) => (
                    <div key={k} style={{ textAlign: "right" }}>
                      <p style={{ fontWeight: 700, fontSize: 13, color: "#0f172a", margin: "0 0 2px" }}>{v}</p>
                      <p style={{ color: "#94a3b8", fontSize: 11, margin: 0 }}>{k}</p>
                    </div>
                  ))}
                </div>
                {r.status === "pending" && (
                  <div style={{ display: "flex", gap: 8 }} onClick={e => e.stopPropagation()}>
                    <button onClick={() => updateStatus(r.id, "active")} style={{ background: "#f0fdf4", border: "1px solid #bbf7d0", borderRadius: 8, color: "#16a34a", padding: "6px 14px", fontSize: 12, fontWeight: 600, cursor: "pointer" }}>Approve</button>
                    <button onClick={() => updateStatus(r.id, "suspended")} style={{ background: "#fef2f2", border: "1px solid #fecaca", borderRadius: 8, color: "#dc2626", padding: "6px 12px", fontSize: 12, cursor: "pointer" }}>Reject</button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
      {selected && (
        <div style={{ background: "white", border: "1px solid #e2e8f0", borderRadius: 14, padding: 20, height: "fit-content", position: "sticky", top: 88 }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 18 }}>
            <h3 style={{ fontSize: 16, fontWeight: 700, color: "#0f172a", margin: 0 }}>{selected.name}</h3>
            <button onClick={() => setSelected(null)} style={{ background: "#f1f5f9", border: "none", borderRadius: 8, width: 30, height: 30, cursor: "pointer" }}>✕</button>
          </div>
          {[["Owner", selected.owner], ["Phone", selected.phone], ["City", selected.city], ["Joined", selected.joinedAt]].map(([k, v]) => (
            <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: "1px solid #f1f5f9" }}>
              <span style={{ color: "#64748b", fontSize: 13 }}>{k}</span>
              <span style={{ color: "#374151", fontSize: 13 }}>{v}</span>
            </div>
          ))}
          <div style={{ marginTop: 16, display: "flex", flexDirection: "column", gap: 8 }}>
            {selected.status === "active" && <button onClick={() => updateStatus(selected.id, "suspended")} style={{ background: "#fef2f2", border: "1px solid #fecaca", borderRadius: 10, color: "#dc2626", padding: "10px", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>Suspend restaurant</button>}
            {selected.status === "suspended" && <button onClick={() => updateStatus(selected.id, "active")} style={{ background: "#f0fdf4", border: "1px solid #bbf7d0", borderRadius: 10, color: "#16a34a", padding: "10px", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>Reactivate</button>}
            {selected.status === "pending" && <>
              <button onClick={() => updateStatus(selected.id, "active")} style={{ background: "#2563eb", border: "none", borderRadius: 10, color: "white", padding: "10px", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>Approve & activate</button>
              <button onClick={() => updateStatus(selected.id, "suspended")} style={{ background: "#fef2f2", border: "1px solid #fecaca", borderRadius: 10, color: "#dc2626", padding: "10px", fontSize: 13, cursor: "pointer" }}>Reject</button>
            </>}
          </div>
        </div>
      )}
    </div>
  );
}

function Riders() {
  const [riders, setRiders] = useState(mockRiders);
  const [filter, setFilter] = useState("all");
  const [showAdd, setShowAdd] = useState(false);
  const [newRider, setNewRider] = useState({ name: "", phone: "", city: "Nairobi", vehicle: "Motorbike" });
  const shown = filter === "all" ? riders : riders.filter(r => r.status === filter);
  const statusCfg = { available: { color: "#16a34a", bg: "#f0fdf4", label: "Available" }, delivering: { color: "#2563eb", bg: "#eff6ff", label: "On delivery" }, offline: { color: "#94a3b8", bg: "#f1f5f9", label: "Offline" } };

  return (
    <div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 14, marginBottom: 24 }}>
        {[["Available", riders.filter(r=>r.status==="available").length, "#16a34a", "✅"],["On delivery", riders.filter(r=>r.status==="delivering").length, "#2563eb", "🛵"],["Offline", riders.filter(r=>r.status==="offline").length, "#94a3b8", "💤"]].map(([label, val, color, icon]) => (
          <StatCard key={label} label={label} value={val} color={color} icon={icon} />
        ))}
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
        <div style={{ display: "flex", gap: 8 }}>
          {["all","available","delivering","offline"].map(f => (
            <button key={f} onClick={() => setFilter(f)} style={{ padding: "7px 14px", borderRadius: 8, border: "1px solid", borderColor: filter === f ? "#2563eb" : "#e2e8f0", background: filter === f ? "#eff6ff" : "white", color: filter === f ? "#2563eb" : "#64748b", fontSize: 12, cursor: "pointer", textTransform: "capitalize" }}>{f === "all" ? `All (${riders.length})` : f}</button>
          ))}
        </div>
        <button onClick={() => setShowAdd(true)} style={{ background: "#2563eb", border: "none", borderRadius: 10, color: "white", padding: "9px 18px", fontSize: 14, fontWeight: 600, cursor: "pointer" }}>+ Add rider</button>
      </div>
      <div style={{ background: "white", border: "1px solid #e2e8f0", borderRadius: 14, overflow: "hidden" }}>
        {shown.map((r, i, arr) => {
          const s = statusCfg[r.status];
          return (
            <div key={r.id} style={{ padding: "14px 18px", borderBottom: i < arr.length - 1 ? "1px solid #f1f5f9" : "none", display: "flex", alignItems: "center", gap: 14 }}>
              <div style={{ width: 40, height: 40, borderRadius: "50%", background: "#f1f5f9", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 14, color: "#64748b", flexShrink: 0 }}>{r.name.split(" ").map(n=>n[0]).join("").substring(0,2)}</div>
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={{ fontWeight: 600, fontSize: 14, color: "#0f172a" }}>{r.name}</span>
                  <span style={{ background: s.bg, color: s.color, borderRadius: 100, padding: "2px 8px", fontSize: 11, fontWeight: 600 }}>{s.label}</span>
                </div>
                <p style={{ color: "#64748b", fontSize: 12, margin: "2px 0 0" }}>{r.city} · {r.vehicle} · Joined {r.joinedAt}</p>
              </div>
              <div style={{ display: "flex", gap: 20 }}>
                {[["Deliveries", r.deliveries], ["Rating", r.rating > 0 ? `⭐ ${r.rating}` : "—"], ["Earned", r.earnings > 0 ? `Ksh ${(r.earnings/1000).toFixed(0)}k` : "—"]].map(([k, v]) => (
                  <div key={k} style={{ textAlign: "right" }}>
                    <p style={{ fontWeight: 700, fontSize: 13, color: "#0f172a", margin: "0 0 2px" }}>{v}</p>
                    <p style={{ color: "#94a3b8", fontSize: 11, margin: 0 }}>{k}</p>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
      {showAdd && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.3)", zIndex: 200, display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }}>
          <div style={{ background: "white", borderRadius: 18, padding: 28, width: "100%", maxWidth: 400, boxShadow: "0 20px 50px rgba(0,0,0,0.15)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 22 }}>
              <h2 style={{ fontSize: 18, fontWeight: 700, color: "#0f172a" }}>Add new rider</h2>
              <button onClick={() => setShowAdd(false)} style={{ background: "#f1f5f9", border: "none", borderRadius: 8, width: 32, height: 32, cursor: "pointer" }}>✕</button>
            </div>
            {[["Full name","name","text","e.g. James Otieno"],["Phone","phone","tel","e.g. 0712 345 678"]].map(([label,key,type,ph]) => (
              <div key={key} style={{ marginBottom: 14 }}>
                <label style={{ display: "block", fontSize: 13, fontWeight: 500, color: "#374151", marginBottom: 6 }}>{label}</label>
                <input value={newRider[key]} onChange={e => setNewRider(p => ({...p,[key]:e.target.value}))} type={type} placeholder={ph} style={{ width: "100%", padding: "10px 14px", border: "1px solid #e2e8f0", borderRadius: 10, fontSize: 14, outline: "none" }} />
              </div>
            ))}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 20 }}>
              {[["City","city",["Nairobi","Mombasa","Kisumu","Nakuru"]],["Vehicle","vehicle",["Motorbike","Bicycle","Car"]]].map(([label,key,opts]) => (
                <div key={key}>
                  <label style={{ display: "block", fontSize: 13, fontWeight: 500, color: "#374151", marginBottom: 6 }}>{label}</label>
                  <select value={newRider[key]} onChange={e => setNewRider(p => ({...p,[key]:e.target.value}))} style={{ width: "100%", padding: "10px 14px", border: "1px solid #e2e8f0", borderRadius: 10, fontSize: 14, outline: "none", background: "white" }}>
                    {opts.map(o => <option key={o}>{o}</option>)}
                  </select>
                </div>
              ))}
            </div>
            <div style={{ display: "flex", gap: 10 }}>
              <button onClick={() => setShowAdd(false)} style={{ flex: 1, background: "#f1f5f9", border: "none", borderRadius: 10, color: "#64748b", padding: "12px", cursor: "pointer" }}>Cancel</button>
              <button onClick={() => { setRiders(p => [...p, { id: Date.now(), ...newRider, status: "offline", deliveries: 0, rating: 0, earnings: 0, joinedAt: "Today", currentOrder: null }]); setShowAdd(false); }} style={{ flex: 2, background: "#2563eb", border: "none", borderRadius: 10, color: "white", padding: "12px", fontWeight: 600, cursor: "pointer" }}>Add rider</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function Orders() {
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const shown = mockOrders.filter(o => {
    const mf = filter === "all" || o.status === filter;
    const ms = !search || o.id.toLowerCase().includes(search.toLowerCase()) || o.customer.toLowerCase().includes(search.toLowerCase()) || o.restaurant.toLowerCase().includes(search.toLowerCase());
    return mf && ms;
  });
  const statusCfg = { preparing: ["#2563eb","Preparing"], ready: ["#7c3aed","Ready"], delivering: ["#d97706","Delivering"], delivered: ["#16a34a","Delivered"], cancelled: ["#dc2626","Cancelled"] };

  return (
    <div>
      <div style={{ display: "flex", gap: 10, marginBottom: 20, flexWrap: "wrap" }}>
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search orders..." style={{ flex: 1, minWidth: 200, padding: "9px 14px", border: "1px solid #e2e8f0", borderRadius: 10, fontSize: 13, outline: "none" }} />
        {["all","preparing","delivering","delivered","cancelled"].map(f => (
          <button key={f} onClick={() => setFilter(f)} style={{ padding: "8px 14px", borderRadius: 8, border: "1px solid", borderColor: filter === f ? "#2563eb" : "#e2e8f0", background: filter === f ? "#eff6ff" : "white", color: filter === f ? "#2563eb" : "#64748b", fontSize: 12, cursor: "pointer", textTransform: "capitalize" }}>
            {f === "all" ? `All (${mockOrders.length})` : f}
          </button>
        ))}
      </div>
      <div style={{ background: "white", border: "1px solid #e2e8f0", borderRadius: 14, overflow: "hidden" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ background: "#f8fafc" }}>
              {["Order ID","Restaurant","Customer","Total","Commission","Payment","Status"].map(h => (
                <th key={h} style={{ padding: "10px 16px", textAlign: "left", fontSize: 12, fontWeight: 600, color: "#64748b", textTransform: "uppercase", letterSpacing: 0.5, borderBottom: "1px solid #e2e8f0" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {shown.map((o, i, arr) => {
              const [color, label] = statusCfg[o.status] || ["#94a3b8","Unknown"];
              return (
                <tr key={o.id} style={{ borderBottom: i < arr.length - 1 ? "1px solid #f1f5f9" : "none" }}>
                  <td style={{ padding: "12px 16px", fontSize: 13, color: "#2563eb", fontFamily: "monospace", fontWeight: 600 }}>{o.id}</td>
                  <td style={{ padding: "12px 16px", fontSize: 13, color: "#374151" }}>{o.restaurant}</td>
                  <td style={{ padding: "12px 16px", fontSize: 13, color: "#64748b" }}>{o.customer}</td>
                  <td style={{ padding: "12px 16px", fontSize: 13, fontWeight: 600, color: "#0f172a" }}>Ksh {o.total.toLocaleString()}</td>
                  <td style={{ padding: "12px 16px", fontSize: 13, color: "#16a34a", fontWeight: 600 }}>Ksh {o.commission}</td>
                  <td style={{ padding: "12px 16px", fontSize: 13, color: o.payment === "M-Pesa" ? "#2563eb" : "#64748b" }}>{o.payment}</td>
                  <td style={{ padding: "12px 16px" }}><span style={{ background: `${color}15`, color, borderRadius: 100, padding: "3px 10px", fontSize: 11, fontWeight: 600, border: `1px solid ${color}33` }}>{label}</span></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Payouts() {
  const [tab, setTab] = useState("restaurants");
  const [paid, setPaid] = useState({});

  return (
    <div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 14, marginBottom: 24 }}>
        <StatCard label="Commission collected" value="Ksh 187,305" color="#16a34a" icon="🏦" />
        <StatCard label="Restaurant payouts" value="Ksh 1.06M" color="#2563eb" icon="🍽️" />
        <StatCard label="Rider payouts" value="Ksh 196,400" color="#7c3aed" icon="🛵" />
      </div>
      <div style={{ display: "flex", gap: 4, marginBottom: 20, background: "#f1f5f9", padding: 4, borderRadius: 10, width: "fit-content" }}>
        {[["restaurants","Restaurants"],["riders","Riders"]].map(([val, label]) => (
          <button key={val} onClick={() => setTab(val)} style={{ padding: "7px 20px", borderRadius: 8, border: "none", background: tab === val ? "white" : "none", color: tab === val ? "#0f172a" : "#64748b", fontSize: 13, fontWeight: tab === val ? 600 : 400, cursor: "pointer", boxShadow: tab === val ? "0 1px 3px rgba(0,0,0,0.08)" : "none" }}>{label}</button>
        ))}
      </div>
      <div style={{ background: "white", border: "1px solid #e2e8f0", borderRadius: 14, overflow: "hidden" }}>
        {tab === "restaurants" ? (
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead><tr style={{ background: "#f8fafc" }}>
              {["Restaurant","Orders","Revenue","Commission","Net payout","Action"].map(h => <th key={h} style={{ padding: "10px 16px", textAlign: "left", fontSize: 12, fontWeight: 600, color: "#64748b", textTransform: "uppercase", letterSpacing: 0.5, borderBottom: "1px solid #e2e8f0" }}>{h}</th>)}
            </tr></thead>
            <tbody>
              {mockRestaurants.filter(r => r.status === "active").map((r, i, arr) => {
                const net = r.revenue - r.commission;
                const isPaid = paid[r.id];
                return (
                  <tr key={r.id} style={{ borderBottom: i < arr.length - 1 ? "1px solid #f1f5f9" : "none" }}>
                    <td style={{ padding: "12px 16px" }}><p style={{ fontWeight: 600, fontSize: 14, color: "#0f172a", margin: "0 0 2px" }}>{r.name}</p><p style={{ color: "#64748b", fontSize: 12, margin: 0 }}>{r.city}</p></td>
                    <td style={{ padding: "12px 16px", fontSize: 13, color: "#374151" }}>{r.orders}</td>
                    <td style={{ padding: "12px 16px", fontSize: 13, color: "#374151" }}>Ksh {(r.revenue/1000).toFixed(0)}k</td>
                    <td style={{ padding: "12px 16px", fontSize: 13, color: "#dc2626" }}>− Ksh {(r.commission/1000).toFixed(0)}k</td>
                    <td style={{ padding: "12px 16px", fontSize: 14, fontWeight: 700, color: "#16a34a" }}>Ksh {(net/1000).toFixed(0)}k</td>
                    <td style={{ padding: "12px 16px" }}>
                      <button onClick={() => setPaid(p => ({...p,[r.id]:true}))} style={{ background: isPaid ? "#f0fdf4" : "#2563eb", border: isPaid ? "1px solid #bbf7d0" : "none", borderRadius: 8, color: isPaid ? "#16a34a" : "white", padding: "6px 14px", fontSize: 12, fontWeight: 600, cursor: isPaid ? "default" : "pointer" }}>
                        {isPaid ? "✓ Paid" : "Pay now"}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        ) : (
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead><tr style={{ background: "#f8fafc" }}>
              {["Rider","City","Deliveries","Earnings","Action"].map(h => <th key={h} style={{ padding: "10px 16px", textAlign: "left", fontSize: 12, fontWeight: 600, color: "#64748b", textTransform: "uppercase", letterSpacing: 0.5, borderBottom: "1px solid #e2e8f0" }}>{h}</th>)}
            </tr></thead>
            <tbody>
              {mockRiders.map((r, i, arr) => {
                const isPaid = paid[`rider-${r.id}`];
                return (
                  <tr key={r.id} style={{ borderBottom: i < arr.length - 1 ? "1px solid #f1f5f9" : "none" }}>
                    <td style={{ padding: "12px 16px" }}><p style={{ fontWeight: 600, fontSize: 14, color: "#0f172a", margin: "0 0 2px" }}>{r.name}</p><p style={{ color: "#64748b", fontSize: 12, margin: 0 }}>{r.phone}</p></td>
                    <td style={{ padding: "12px 16px", fontSize: 13, color: "#374151" }}>{r.city}</td>
                    <td style={{ padding: "12px 16px", fontSize: 13, color: "#374151" }}>{r.deliveries}</td>
                    <td style={{ padding: "12px 16px", fontSize: 14, fontWeight: 700, color: "#16a34a" }}>Ksh {r.earnings.toLocaleString()}</td>
                    <td style={{ padding: "12px 16px" }}>
                      <button onClick={() => setPaid(p => ({...p,[`rider-${r.id}`]:true}))} style={{ background: isPaid ? "#f0fdf4" : "#eff6ff", border: isPaid ? "1px solid #bbf7d0" : "1px solid #bfdbfe", borderRadius: 8, color: isPaid ? "#16a34a" : "#2563eb", padding: "6px 14px", fontSize: 12, fontWeight: 600, cursor: isPaid ? "default" : "pointer" }}>
                        {isPaid ? "✓ Paid" : "Pay"}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

function Login({ onLogin }) {
  const [loading, setLoading] = useState(false);
  return (
    <div style={{ minHeight: "100vh", background: "#f8fafc", display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }}>
      <div style={{ width: "100%", maxWidth: 380 }}>
        <div style={{ textAlign: "center", marginBottom: 28 }}>
          <div style={{ width: 52, height: 52, borderRadius: 14, background: "#2563eb", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 12px", color: "white", fontWeight: 800, fontSize: 22 }}>T</div>
          <h1 style={{ fontSize: 24, fontWeight: 800, color: "#0f172a", margin: "0 0 4px" }}>trampet</h1>
          <p style={{ color: "#2563eb", fontSize: 12, fontWeight: 600, textTransform: "uppercase", letterSpacing: 1 }}>Admin console</p>
        </div>
        <div style={{ background: "white", border: "1px solid #e2e8f0", borderRadius: 18, padding: "28px 24px", boxShadow: "0 4px 16px rgba(0,0,0,0.06)" }}>
          <h2 style={{ fontSize: 18, fontWeight: 700, color: "#0f172a", margin: "0 0 22px" }}>Admin sign in</h2>
          {[["Email","email","admin@trampet.co.ke"],["Password","password","••••••••"]].map(([label,type,ph]) => (
            <div key={label} style={{ marginBottom: 14 }}>
              <label style={{ display: "block", fontSize: 13, fontWeight: 500, color: "#374151", marginBottom: 6 }}>{label}</label>
              <input type={type} placeholder={ph} style={{ width: "100%", padding: "11px 14px", border: "1px solid #e2e8f0", borderRadius: 10, fontSize: 14, outline: "none" }} />
            </div>
          ))}
          <button onClick={() => { setLoading(true); setTimeout(onLogin, 1000); }} style={{ width: "100%", background: "#2563eb", border: "none", borderRadius: 12, padding: "13px", color: "white", fontSize: 15, fontWeight: 700, cursor: "pointer", marginTop: 6 }}>
            {loading ? "Signing in..." : "Sign in"}
          </button>
          <p style={{ color: "#94a3b8", fontSize: 12, textAlign: "center", marginTop: 14 }}>Demo: any email + password</p>
        </div>
      </div>
    </div>
  );
}
