import { useState } from "react";
import { platformStats, mockOrders, mockRiders, mockRestaurants } from "../data/mockData";

export default function OverviewPage({ onNavigate }) {
  const [period, setPeriod] = useState("today");
  const data = platformStats[period];
  const maxRev = Math.max(...platformStats.dailyRevenue.map(d => d.revenue));
  const activeOrders = mockOrders.filter(o => ["preparing","ready","delivering"].includes(o.status));
  const availableRiders = mockRiders.filter(r => r.status === "available").length;
  const pendingRestaurants = mockRestaurants.filter(r => r.status === "pending").length;

  return (
    <div>
      {/* Alert banners */}
      {pendingRestaurants > 0 && (
        <div onClick={() => onNavigate("restaurants")} style={{
          background: "#1a1200", border: "1px solid #3a2800",
          borderRadius: 10, padding: "12px 18px", marginBottom: 16,
          display: "flex", alignItems: "center", gap: 12, cursor: "pointer"
        }}>
          <span style={{ fontSize: 18 }}>⏳</span>
          <span style={{ color: "#f59e0b", fontSize: 14 }}>
            <strong>{pendingRestaurants} restaurant{pendingRestaurants > 1 ? "s" : ""}</strong> waiting for approval
          </span>
          <span style={{ marginLeft: "auto", color: "#f59e0b", fontSize: 13 }}>Review →</span>
        </div>
      )}

      {/* Period tabs */}
      <div style={{ display: "flex", gap: 8, marginBottom: 24 }}>
        {["today","week","month"].map(p => (
          <button key={p} onClick={() => setPeriod(p)} style={{
            background: period === p ? "#1a1a1a" : "none",
            border: `1px solid ${period === p ? "#ff6b2b" : "#1e1e1e"}`,
            borderRadius: 8, padding: "8px 20px",
            color: period === p ? "#ff6b2b" : "#555",
            fontSize: 13, fontWeight: period === p ? 600 : 400, cursor: "pointer"
          }}>{p === "today" ? "Today" : p === "week" ? "This week" : "This month"}</button>
        ))}
      </div>

      {/* Main stats */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12, marginBottom: 12 }}>
        <StatCard icon="💰" label="Platform revenue" value={`Ksh ${data.revenue.toLocaleString()}`} color="#ff6b2b" />
        <StatCard icon="🏦" label="Commission earned" value={`Ksh ${data.commission.toLocaleString()}`} color="#16a34a" />
        <StatCard icon="📋" label="Total orders" value={data.orders} color="#3b82f6" />
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12, marginBottom: 28 }}>
        <StatCard icon="🛵" label="Deliveries completed" value={data.deliveries} color="#8b5cf6" />
        <StatCard icon="🍽️" label="New restaurants" value={data.newRestaurants} color="#f59e0b" />
        <StatCard icon="👤" label="Active riders" value={`${availableRiders} available`} color="#06b6d4" />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
        {/* Bar chart */}
        <div style={{ background: "#111", border: "1px solid #1a1a1a", borderRadius: 14, padding: "20px 22px" }}>
          <h3 style={{ color: "#fff", fontFamily: "'Syne',sans-serif", fontSize: 15, fontWeight: 700, margin: "0 0 20px" }}>Daily revenue (this week)</h3>
          <div style={{ display: "flex", alignItems: "flex-end", gap: 6, height: 120 }}>
            {platformStats.dailyRevenue.map((d, i) => {
              const h = (d.revenue / maxRev) * 100;
              const isToday = i === new Date().getDay() - 1;
              return (
                <div key={d.day} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 6, height: "100%" }}>
                  <div style={{ flex: 1, display: "flex", alignItems: "flex-end", width: "100%" }}>
                    <div style={{
                      width: "100%", height: `${h}%`, minHeight: 4,
                      background: isToday ? "linear-gradient(to top, #ff6b2b, #ff9a6b)" : "#1e2a1e",
                      border: `1px solid ${isToday ? "#ff6b2b" : "#2a3a2a"}`,
                      borderRadius: "4px 4px 0 0"
                    }} />
                  </div>
                  <span style={{ color: isToday ? "#ff6b2b" : "#444", fontSize: 11 }}>{d.day}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Revenue by city */}
        <div style={{ background: "#111", border: "1px solid #1a1a1a", borderRadius: 14, padding: "20px 22px" }}>
          <h3 style={{ color: "#fff", fontFamily: "'Syne',sans-serif", fontSize: 15, fontWeight: 700, margin: "0 0 20px" }}>Revenue by city</h3>
          {platformStats.revenueByCity.map((c, i) => {
            const max = Math.max(...platformStats.revenueByCity.map(x => x.revenue));
            const colors = ["#ff6b2b", "#3b82f6", "#16a34a"];
            return (
              <div key={c.city} style={{ marginBottom: i < 2 ? 16 : 0 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                  <span style={{ color: "#ccc", fontSize: 13 }}>{c.city}</span>
                  <div style={{ display: "flex", gap: 12 }}>
                    <span style={{ color: "#555", fontSize: 12 }}>{c.orders} orders</span>
                    <span style={{ color: "#fff", fontSize: 13, fontWeight: 600 }}>Ksh {c.revenue.toLocaleString()}</span>
                  </div>
                </div>
                <div style={{ background: "#1a1a1a", borderRadius: 4, height: 6 }}>
                  <div style={{ width: `${(c.revenue / max) * 100}%`, height: "100%", background: colors[i], borderRadius: 4 }} />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Active orders live feed */}
      <div style={{ background: "#111", border: "1px solid #1a1a1a", borderRadius: 14, padding: "20px 22px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
          <h3 style={{ color: "#fff", fontFamily: "'Syne',sans-serif", fontSize: 15, fontWeight: 700, margin: 0 }}>
            Live orders <span style={{ color: "#ff6b2b" }}>({activeOrders.length})</span>
          </h3>
          <button onClick={() => onNavigate("orders")} style={{
            background: "none", border: "1px solid #2a2a2a", borderRadius: 8,
            color: "#666", fontSize: 12, padding: "5px 12px", cursor: "pointer"
          }}>View all</button>
        </div>
        {activeOrders.length === 0 ? (
          <p style={{ color: "#444", fontSize: 14, textAlign: "center", padding: "20px 0" }}>No active orders right now</p>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {activeOrders.map(o => {
              const statusColors = { preparing: "#3b82f6", ready: "#8b5cf6", delivering: "#16a34a" };
              const statusLabels = { preparing: "Preparing", ready: "Ready", delivering: "Delivering" };
              return (
                <div key={o.id} style={{
                  background: "#0d0d0d", border: "1px solid #1a1a1a",
                  borderRadius: 10, padding: "12px 16px",
                  display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap"
                }}>
                  <div style={{
                    background: `${statusColors[o.status]}15`,
                    border: `1px solid ${statusColors[o.status]}33`,
                    borderRadius: 100, padding: "3px 10px",
                    color: statusColors[o.status], fontSize: 11, fontWeight: 700, flexShrink: 0
                  }}>{statusLabels[o.status]}</div>
                  <span style={{ color: "#888", fontSize: 13, fontFamily: "monospace" }}>{o.id}</span>
                  <span style={{ color: "#ccc", fontSize: 13, flex: 1 }}>{o.restaurant}</span>
                  <span style={{ color: "#666", fontSize: 13 }}>{o.customer}</span>
                  <span style={{ color: "#fff", fontWeight: 700, fontSize: 13 }}>Ksh {o.total.toLocaleString()}</span>
                  <span style={{ color: "#555", fontSize: 12 }}>{o.placedAt}</span>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

function StatCard({ icon, label, value, color }) {
  return (
    <div style={{ background: "#111", border: "1px solid #1a1a1a", borderRadius: 12, padding: "16px 18px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 }}>
        <span style={{ fontSize: 20 }}>{icon}</span>
      </div>
      <p style={{ color, fontSize: 24, fontWeight: 800, margin: "0 0 4px", fontFamily: "'Syne',sans-serif" }}>{value}</p>
      <p style={{ color: "#555", fontSize: 11, margin: 0, textTransform: "uppercase", letterSpacing: 0.5 }}>{label}</p>
    </div>
  );
}
