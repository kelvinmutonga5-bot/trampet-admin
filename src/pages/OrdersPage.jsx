import { useState } from "react";
import { mockOrders } from "../data/mockData";

const STATUS_CFG = {
  preparing:  { color: "#3b82f6", bg: "#3b82f615", label: "Preparing" },
  ready:      { color: "#8b5cf6", bg: "#8b5cf615", label: "Ready" },
  delivering: { color: "#f59e0b", bg: "#f59e0b15", label: "Delivering" },
  delivered:  { color: "#16a34a", bg: "#16a34a15", label: "Delivered" },
  cancelled:  { color: "#ef4444", bg: "#ef444415", label: "Cancelled" },
};

export default function OrdersPage() {
  const [orders] = useState(mockOrders);
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");

  const shown = orders.filter(o => {
    const matchFilter = filter === "all" || o.status === filter;
    const matchSearch = search === "" ||
      o.id.toLowerCase().includes(search.toLowerCase()) ||
      o.customer.toLowerCase().includes(search.toLowerCase()) ||
      o.restaurant.toLowerCase().includes(search.toLowerCase());
    return matchFilter && matchSearch;
  });

  const totalRevenue = shown.reduce((s, o) => s + o.total, 0);
  const totalCommission = shown.reduce((s, o) => s + o.commission, 0);

  return (
    <div>
      {/* Toolbar */}
      <div style={{ display: "flex", gap: 10, marginBottom: 20, flexWrap: "wrap" }}>
        <input
          value={search} onChange={e => setSearch(e.target.value)}
          placeholder="Search by order ID, customer, restaurant..."
          style={{
            flex: 1, minWidth: 200, background: "#111", border: "1px solid #2a2a2a",
            borderRadius: 10, padding: "9px 14px", color: "#fff",
            fontSize: 13, outline: "none", fontFamily: "inherit"
          }}
        />
        {["all", "preparing", "delivering", "delivered", "cancelled"].map(f => (
          <button key={f} onClick={() => setFilter(f)} style={{
            background: filter === f ? "#1a1a1a" : "none",
            border: `1px solid ${filter === f ? "#ff6b2b" : "#1e1e1e"}`,
            borderRadius: 8, padding: "7px 14px",
            color: filter === f ? "#ff6b2b" : "#555",
            fontSize: 12, cursor: "pointer", textTransform: "capitalize"
          }}>{f === "all" ? `All (${orders.length})` : f}</button>
        ))}
      </div>

      {/* Summary bar */}
      <div style={{
        background: "#111", border: "1px solid #1a1a1a",
        borderRadius: 12, padding: "12px 18px", marginBottom: 16,
        display: "flex", gap: 32, flexWrap: "wrap"
      }}>
        <div>
          <span style={{ color: "#555", fontSize: 12 }}>Showing </span>
          <span style={{ color: "#fff", fontWeight: 700 }}>{shown.length}</span>
          <span style={{ color: "#555", fontSize: 12 }}> orders</span>
        </div>
        <div>
          <span style={{ color: "#555", fontSize: 12 }}>Revenue: </span>
          <span style={{ color: "#fff", fontWeight: 700 }}>Ksh {totalRevenue.toLocaleString()}</span>
        </div>
        <div>
          <span style={{ color: "#555", fontSize: 12 }}>Commission: </span>
          <span style={{ color: "#16a34a", fontWeight: 700 }}>Ksh {totalCommission.toLocaleString()}</span>
        </div>
      </div>

      {/* Orders table */}
      <div style={{ background: "#111", border: "1px solid #1a1a1a", borderRadius: 14, overflow: "hidden" }}>
        {/* Table header */}
        <div style={{
          display: "grid", gridTemplateColumns: "120px 1fr 1fr 1fr 90px 90px 80px 100px",
          padding: "10px 16px", borderBottom: "1px solid #1a1a1a",
          background: "#0d0d0d"
        }}>
          {["Order ID", "Restaurant", "Customer", "Rider", "Total", "Commission", "Payment", "Status"].map(h => (
            <span key={h} style={{ color: "#444", fontSize: 11, textTransform: "uppercase", letterSpacing: 0.5 }}>{h}</span>
          ))}
        </div>

        {shown.length === 0 ? (
          <div style={{ padding: "40px", textAlign: "center", color: "#444" }}>No orders found</div>
        ) : (
          shown.map((o, i) => {
            const sc = STATUS_CFG[o.status];
            return (
              <div key={o.id} style={{
                display: "grid",
                gridTemplateColumns: "120px 1fr 1fr 1fr 90px 90px 80px 100px",
                padding: "12px 16px",
                borderBottom: i < shown.length - 1 ? "1px solid #141414" : "none",
                alignItems: "center"
              }}>
                <span style={{ color: "#ff6b2b", fontSize: 12, fontFamily: "monospace", fontWeight: 600 }}>{o.id}</span>
                <span style={{ color: "#ccc", fontSize: 13 }}>{o.restaurant}</span>
                <span style={{ color: "#888", fontSize: 13 }}>{o.customer}</span>
                <span style={{ color: o.rider ? "#888" : "#333", fontSize: 13 }}>{o.rider || "Unassigned"}</span>
                <span style={{ color: "#fff", fontSize: 13, fontWeight: 600 }}>Ksh {o.total.toLocaleString()}</span>
                <span style={{ color: "#16a34a", fontSize: 13, fontWeight: 600 }}>Ksh {o.commission}</span>
                <span style={{ color: o.payment === "M-Pesa" ? "#3b82f6" : "#888", fontSize: 12 }}>{o.payment}</span>
                <div style={{
                  background: sc.bg, border: `1px solid ${sc.color}33`,
                  borderRadius: 100, padding: "3px 10px",
                  color: sc.color, fontSize: 11, fontWeight: 700,
                  display: "inline-block", whiteSpace: "nowrap"
                }}>{sc.label}</div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
