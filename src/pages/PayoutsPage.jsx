import { useState } from "react";
import { mockRestaurants, mockRiders } from "../data/mockData";

export default function PayoutsPage() {
  const [tab, setTab] = useState("restaurants");
  const [paid, setPaid] = useState({});

  function markPaid(id) {
    setPaid(p => ({ ...p, [id]: true }));
  }

  const totalRestaurantPayouts = mockRestaurants
    .filter(r => r.status === "active")
    .reduce((s, r) => s + (r.revenue - r.commission), 0);

  const totalRiderPayouts = mockRiders.reduce((s, r) => s + r.earnings, 0);

  return (
    <div>
      {/* Summary */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12, marginBottom: 28 }}>
        <StatCard icon="🏦" label="Commission collected (month)" value="Ksh 187,305" color="#16a34a" />
        <StatCard icon="🍽️" label="Restaurant payouts due" value={`Ksh ${(totalRestaurantPayouts/1000).toFixed(0)}k`} color="#ff6b2b" />
        <StatCard icon="🛵" label="Rider payouts due" value={`Ksh ${(totalRiderPayouts/1000).toFixed(0)}k`} color="#3b82f6" />
      </div>

      {/* Payout schedule note */}
      <div style={{
        background: "#0a1a0a", border: "1px solid #1a2a1a",
        borderRadius: 12, padding: "14px 18px", marginBottom: 24,
        display: "flex", gap: 12, alignItems: "flex-start"
      }}>
        <span style={{ fontSize: 18 }}>📅</span>
        <div>
          <p style={{ color: "#16a34a", fontSize: 13, fontWeight: 600, margin: "0 0 2px" }}>Payout schedule</p>
          <p style={{ color: "#555", fontSize: 13, margin: 0 }}>
            Restaurant payouts are processed every <strong style={{ color: "#888" }}>Friday via M-Pesa</strong>.
            Rider earnings are paid <strong style={{ color: "#888" }}>daily</strong> at end of shift.
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
        <TabBtn label="Restaurants" active={tab === "restaurants"} onClick={() => setTab("restaurants")} />
        <TabBtn label="Riders" active={tab === "riders"} onClick={() => setTab("riders")} />
      </div>

      {/* Restaurant payouts */}
      {tab === "restaurants" && (
        <div style={{ background: "#111", border: "1px solid #1a1a1a", borderRadius: 14, overflow: "hidden" }}>
          <div style={{
            display: "grid", gridTemplateColumns: "1fr 100px 100px 120px 120px",
            padding: "10px 18px", borderBottom: "1px solid #1a1a1a", background: "#0d0d0d"
          }}>
            {["Restaurant", "Orders", "Revenue", "Commission (15%)", "Net payout"].map(h => (
              <span key={h} style={{ color: "#444", fontSize: 11, textTransform: "uppercase", letterSpacing: 0.5 }}>{h}</span>
            ))}
          </div>
          {mockRestaurants.filter(r => r.status === "active").map((r, i, arr) => {
            const net = r.revenue - r.commission;
            const isPaid = paid[r.id];
            return (
              <div key={r.id} style={{
                display: "grid", gridTemplateColumns: "1fr 100px 100px 120px 120px",
                padding: "14px 18px", alignItems: "center",
                borderBottom: i < arr.length - 1 ? "1px solid #141414" : "none"
              }}>
                <div>
                  <p style={{ color: "#fff", fontSize: 14, fontWeight: 600, margin: "0 0 2px" }}>{r.name}</p>
                  <p style={{ color: "#555", fontSize: 12, margin: 0 }}>{r.city} · {r.owner}</p>
                </div>
                <span style={{ color: "#888", fontSize: 13 }}>{r.orders}</span>
                <span style={{ color: "#ccc", fontSize: 13 }}>Ksh {(r.revenue/1000).toFixed(0)}k</span>
                <span style={{ color: "#ef4444", fontSize: 13 }}>− Ksh {(r.commission/1000).toFixed(0)}k</span>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <span style={{ color: "#16a34a", fontWeight: 700, fontSize: 14 }}>Ksh {(net/1000).toFixed(0)}k</span>
                  <button onClick={() => markPaid(r.id)} style={{
                    background: isPaid ? "#0a2a0a" : "#ff6b2b",
                    border: isPaid ? "1px solid #1a4a1a" : "none",
                    borderRadius: 7, color: isPaid ? "#16a34a" : "#fff",
                    padding: "5px 12px", fontSize: 11, fontWeight: 600,
                    cursor: isPaid ? "default" : "pointer"
                  }}>{isPaid ? "✓ Paid" : "Pay now"}</button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Rider payouts */}
      {tab === "riders" && (
        <div style={{ background: "#111", border: "1px solid #1a1a1a", borderRadius: 14, overflow: "hidden" }}>
          <div style={{
            display: "grid", gridTemplateColumns: "1fr 80px 100px 120px",
            padding: "10px 18px", borderBottom: "1px solid #1a1a1a", background: "#0d0d0d"
          }}>
            {["Rider", "Deliveries", "City", "Earnings"].map(h => (
              <span key={h} style={{ color: "#444", fontSize: 11, textTransform: "uppercase", letterSpacing: 0.5 }}>{h}</span>
            ))}
          </div>
          {mockRiders.map((r, i, arr) => {
            const isPaid = paid[`rider-${r.id}`];
            return (
              <div key={r.id} style={{
                display: "grid", gridTemplateColumns: "1fr 80px 100px 120px",
                padding: "14px 18px", alignItems: "center",
                borderBottom: i < arr.length - 1 ? "1px solid #141414" : "none"
              }}>
                <div>
                  <p style={{ color: "#fff", fontSize: 14, fontWeight: 600, margin: "0 0 2px" }}>{r.name}</p>
                  <p style={{ color: "#555", fontSize: 12, margin: 0 }}>{r.phone} · {r.vehicle}</p>
                </div>
                <span style={{ color: "#888", fontSize: 13 }}>{r.deliveries}</span>
                <span style={{ color: "#888", fontSize: 13 }}>{r.city}</span>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <span style={{ color: "#16a34a", fontWeight: 700, fontSize: 14 }}>
                    Ksh {r.earnings.toLocaleString()}
                  </span>
                  <button onClick={() => markPaid(`rider-${r.id}`)} style={{
                    background: isPaid ? "#0a2a0a" : "#1a1a3a",
                    border: isPaid ? "1px solid #1a4a1a" : "1px solid #2a2a5a",
                    borderRadius: 7, color: isPaid ? "#16a34a" : "#6b8bff",
                    padding: "5px 12px", fontSize: 11, fontWeight: 600,
                    cursor: isPaid ? "default" : "pointer"
                  }}>{isPaid ? "✓ Paid" : "Pay"}</button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

function StatCard({ icon, label, value, color }) {
  return (
    <div style={{ background: "#111", border: "1px solid #1a1a1a", borderRadius: 12, padding: "16px 18px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
        <span style={{ fontSize: 20 }}>{icon}</span>
      </div>
      <p style={{ color, fontSize: 22, fontWeight: 800, margin: "0 0 4px", fontFamily: "'Syne',sans-serif" }}>{value}</p>
      <p style={{ color: "#555", fontSize: 11, margin: 0, textTransform: "uppercase", letterSpacing: 0.5 }}>{label}</p>
    </div>
  );
}

function TabBtn({ label, active, onClick }) {
  return (
    <button onClick={onClick} style={{
      background: active ? "#1a1a1a" : "none",
      border: `1px solid ${active ? "#ff6b2b" : "#1e1e1e"}`,
      borderRadius: 8, padding: "8px 20px",
      color: active ? "#ff6b2b" : "#555",
      fontSize: 13, fontWeight: active ? 600 : 400, cursor: "pointer"
    }}>{label}</button>
  );
}
