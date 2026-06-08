import { useState } from "react";
import Sidebar from "./components/Sidebar";
import OverviewPage from "./pages/OverviewPage";
import RestaurantsPage from "./pages/RestaurantsPage";
import RidersPage from "./pages/RidersPage";
import OrdersPage from "./pages/OrdersPage";
import PayoutsPage from "./pages/PayoutsPage";
import LoginPage from "./pages/LoginPage";

export default function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [page, setPage] = useState("overview");
  const [sidebarOpen, setSidebarOpen] = useState(true);

  if (!loggedIn) return <LoginPage onLogin={() => setLoggedIn(true)} />;

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "#080808" }}>
      <Sidebar page={page} onNavigate={setPage} open={sidebarOpen} onToggle={() => setSidebarOpen(p => !p)} />

      <main style={{
        flex: 1, marginLeft: sidebarOpen ? 240 : 72,
        transition: "margin-left 0.3s ease",
        minHeight: "100vh", overflow: "auto"
      }}>
        {/* Topbar */}
        <div style={{
          background: "#0d0d0d", borderBottom: "1px solid #1a1a1a",
          padding: "0 28px", height: 60,
          display: "flex", alignItems: "center", justifyContent: "space-between",
          position: "sticky", top: 0, zIndex: 50
        }}>
          <span style={{ color: "#fff", fontWeight: 700, fontSize: 16, fontFamily: "'Syne',sans-serif" }}>
            {page === "overview" && "Platform Overview"}
            {page === "restaurants" && "Restaurants"}
            {page === "riders" && "Riders"}
            {page === "orders" && "All Orders"}
            {page === "payouts" && "Payouts"}
          </span>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{
              background: "#0a1a0a", border: "1px solid #1a2a1a",
              borderRadius: 8, padding: "5px 12px",
              display: "flex", alignItems: "center", gap: 6
            }}>
              <div style={{ width: 7, height: 7, borderRadius: "50%", background: "#16a34a" }} />
              <span style={{ color: "#16a34a", fontSize: 12, fontWeight: 600 }}>Platform live</span>
            </div>
            <div style={{
              width: 34, height: 34, borderRadius: 10,
              background: "linear-gradient(135deg, #ff6b2b, #ff3d00)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontWeight: 800, color: "#fff", fontSize: 13, fontFamily: "'Syne',sans-serif"
            }}>AD</div>
          </div>
        </div>

        <div style={{ padding: 28 }}>
          {page === "overview"     && <OverviewPage onNavigate={setPage} />}
          {page === "restaurants"  && <RestaurantsPage />}
          {page === "riders"       && <RidersPage />}
          {page === "orders"       && <OrdersPage />}
          {page === "payouts"      && <PayoutsPage />}
        </div>
      </main>
    </div>
  );
}
