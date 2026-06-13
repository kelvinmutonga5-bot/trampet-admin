import { useState, useEffect, useCallback } from "react";
import * as api from "./api.js";

export default function App() {
  const [loggedIn, setLoggedIn] = useState(!!api.getToken());
  const [page, setPage] = useState("overview");
  const [sidebarOpen, setSidebarOpen] = useState(true);

  if (!loggedIn) return <Login onLogin={() => setLoggedIn(true)} />;

  return (
    <div style={{ display:"flex", minHeight:"100vh", background:"#f8fafc", fontFamily:"-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif" }}>
      <Sidebar page={page} onNav={setPage} open={sidebarOpen} onToggle={() => setSidebarOpen(p=>!p)} onLogout={() => { api.logout(); setLoggedIn(false); }} />
      <main style={{ marginLeft:sidebarOpen?220:64, flex:1, transition:"margin-left 0.3s" }}>
        <header style={{ background:"white", borderBottom:"1px solid #e2e8f0", padding:"0 28px", height:60, display:"flex", alignItems:"center", justifyContent:"space-between", position:"sticky", top:0, zIndex:50, boxShadow:"0 1px 3px rgba(0,0,0,0.04)" }}>
          <h1 style={{ fontSize:17, fontWeight:700, color:"#0f172a" }}>
            {{"overview":"Platform Overview","restaurants":"Restaurants","riders":"Riders","orders":"All Orders","payouts":"Payouts"}[page]}
          </h1>
          <div style={{ display:"flex", alignItems:"center", gap:8, background:"#f0fdf4", border:"1px solid #bbf7d0", borderRadius:8, padding:"5px 12px" }}>
            <div style={{ width:7, height:7, borderRadius:"50%", background:"#16a34a" }}/>
            <span style={{ color:"#15803d", fontSize:12, fontWeight:600 }}>Platform live</span>
          </div>
        </header>
        <div style={{ padding:28 }}>
          {page==="overview"     && <Overview onNav={setPage} />}
          {page==="restaurants"  && <Restaurants />}
          {page==="riders"       && <Riders />}
          {page==="orders"       && <Orders />}
          {page==="payouts"      && <Payouts />}
        </div>
      </main>
    </div>
  );
}

function Sidebar({ page, onNav, open, onToggle, onLogout }) {
  const links = [["overview","⚡","Overview"],["restaurants","🍽️","Restaurants"],["riders","🛵","Riders"],["orders","📋","Orders"],["payouts","💰","Payouts"]];
  return (
    <div style={{ width:open?220:64, background:"white", borderRight:"1px solid #e2e8f0", position:"fixed", top:0, left:0, bottom:0, transition:"width 0.3s", overflow:"hidden", display:"flex", flexDirection:"column", zIndex:100 }}>
      <div style={{ height:60, display:"flex", alignItems:"center", padding:"0 16px", borderBottom:"1px solid #f1f5f9", gap:10 }}>
        <div style={{ width:36, height:36, borderRadius:10, background:"linear-gradient(135deg,#2563eb,#1d4ed8)", display:"flex", alignItems:"center", justifyContent:"center", color:"white", fontWeight:800, fontSize:15, flexShrink:0 }}>T</div>
        {open && <div><p style={{ fontWeight:800, fontSize:14, color:"#0f172a", margin:0 }}>trampet</p><p style={{ color:"#2563eb", fontSize:11, margin:0, fontWeight:600 }}>Admin Console</p></div>}
        <button onClick={onToggle} style={{ marginLeft:"auto", background:"none", border:"none", color:"#94a3b8", cursor:"pointer", fontSize:14, flexShrink:0 }}>{open?"◀":"▶"}</button>
      </div>
      <nav style={{ padding:"12px 8px", flex:1 }}>
        {links.map(([id,icon,label]) => (
          <button key={id} onClick={() => onNav(id)} style={{ width:"100%", display:"flex", alignItems:"center", gap:10, padding:"10px 12px", borderRadius:10, background:page===id?"#eff6ff":"transparent", border:"none", cursor:"pointer", marginBottom:2, color:page===id?"#2563eb":"#64748b", transition:"all 0.15s" }}>
            <span style={{ fontSize:18, flexShrink:0 }}>{icon}</span>
            {open && <span style={{ fontSize:14, fontWeight:page===id?600:400, whiteSpace:"nowrap" }}>{label}</span>}
          </button>
        ))}
      </nav>
      {open && (
        <div style={{ padding:"14px 16px", borderTop:"1px solid #f1f5f9" }}>
          <div style={{ background:"#f8fafc", border:"1px solid #e2e8f0", borderRadius:12, padding:"12px 14px" }}>
            <p style={{ color:"#64748b", fontSize:11, margin:"0 0 2px" }}>Logged in as</p>
            <p style={{ fontWeight:600, fontSize:13, color:"#0f172a", margin:"0 0 8px" }}>Admin</p>
            <button onClick={onLogout} style={{ background:"none", border:"1px solid #e2e8f0", borderRadius:8, color:"#dc2626", padding:"5px 12px", fontSize:12, cursor:"pointer", width:"100%" }}>Sign out</button>
          </div>
        </div>
      )}
    </div>
  );
}

function StatCard({ label, value, color, icon, sub }) {
  return (
    <div style={{ background:"white", border:"1px solid #e2e8f0", borderRadius:14, padding:"20px 22px", boxShadow:"0 1px 4px rgba(0,0,0,0.04)" }}>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:12 }}>
        <p style={{ color:"#64748b", fontSize:12, fontWeight:500, margin:0, textTransform:"uppercase", letterSpacing:0.5 }}>{label}</p>
        <span style={{ fontSize:22 }}>{icon}</span>
      </div>
      <p style={{ color, fontSize:28, fontWeight:800, margin:"0 0 4px", lineHeight:1 }}>{value}</p>
      {sub && <p style={{ color:"#94a3b8", fontSize:12, margin:0 }}>{sub}</p>}
    </div>
  );
}

function Overview({ onNav }) {
  const [stats, setStats] = useState(null);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([api.fetchAdminStats(), api.fetchAdminOrders()])
      .then(([s, o]) => { setStats(s); setOrders(Array.isArray(o)?o:[]); })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const active = orders.filter(o => ["preparing","ready","assigned","picked_up"].includes(o.status));

  if (loading) return <div style={{ textAlign:"center", padding:60, color:"#64748b" }}>Loading platform data...</div>;

  const t = stats?.today || {};
  const w = stats?.week || {};

  return (
    <div>
      <div style={{ display:"flex", gap:8, marginBottom:24 }}>
        {[["Today","today"],["This week","week"]].map(([label, key]) => (
          <div key={key} style={{ background: key==="today"?"linear-gradient(135deg,#2563eb,#1d4ed8)":"white", border:"1px solid #e2e8f0", borderRadius:10, padding:"8px 20px", color: key==="today"?"white":"#64748b", fontSize:13, fontWeight: key==="today"?600:400 }}>{label}</div>
        ))}
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:14, marginBottom:14 }}>
        <StatCard label="Revenue" value={`Ksh ${(t.revenue||0).toLocaleString()}`} color="#2563eb" icon="💰" sub="Today" />
        <StatCard label="Commission" value={`Ksh ${(t.commission||0).toLocaleString()}`} color="#16a34a" icon="🏦" sub="Today" />
        <StatCard label="Orders" value={t.orders||0} color="#7c3aed" icon="📋" sub="Today" />
      </div>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:14, marginBottom:28 }}>
        <StatCard label="Deliveries" value={t.deliveries||0} color="#0891b2" icon="🛵" sub="Completed today" />
        <StatCard label="Week Revenue" value={`Ksh ${(w.revenue||0).toLocaleString()}`} color="#d97706" icon="📈" sub="This week" />
        <StatCard label="Week Commission" value={`Ksh ${(w.commission||0).toLocaleString()}`} color="#dc2626" icon="💹" sub="This week" />
      </div>

      <div style={{ background:"white", border:"1px solid #e2e8f0", borderRadius:14, overflow:"hidden", boxShadow:"0 1px 4px rgba(0,0,0,0.04)" }}>
        <div style={{ padding:"16px 20px", borderBottom:"1px solid #f1f5f9", display:"flex", justifyContent:"space-between", alignItems:"center" }}>
          <h3 style={{ fontSize:15, fontWeight:700, color:"#0f172a", margin:0 }}>Live orders <span style={{ color:"#2563eb", fontSize:14, fontWeight:500 }}>({active.length} active)</span></h3>
          <button onClick={() => onNav("orders")} style={{ background:"#f1f5f9", border:"none", borderRadius:8, color:"#64748b", fontSize:12, padding:"6px 14px", cursor:"pointer" }}>View all →</button>
        </div>
        {active.length === 0 ? (
          <p style={{ padding:"32px", textAlign:"center", color:"#94a3b8", fontSize:14 }}>No active orders right now</p>
        ) : active.slice(0,8).map((o,i,arr) => {
          const colors = { preparing:"#7c3aed", ready:"#0891b2", assigned:"#d97706", picked_up:"#2563eb" };
          const labels = { preparing:"Preparing", ready:"Ready", assigned:"Assigned", picked_up:"On the way" };
          return (
            <div key={o.id} style={{ padding:"12px 20px", borderBottom: i<arr.length-1?"1px solid #f8fafc":"none", display:"flex", alignItems:"center", gap:14 }}>
              <span style={{ background:`${colors[o.status]||"#64748b"}15`, color:colors[o.status]||"#64748b", borderRadius:100, padding:"3px 10px", fontSize:11, fontWeight:700, border:`1px solid ${colors[o.status]||"#64748b"}33`, flexShrink:0 }}>{labels[o.status]||o.status}</span>
              <span style={{ color:"#2563eb", fontSize:12, fontFamily:"monospace", fontWeight:600 }}>{o.id}</span>
              <span style={{ color:"#374151", fontSize:13, flex:1 }}>{o.restaurant_name||o.restaurant}</span>
              <span style={{ color:"#64748b", fontSize:13 }}>{o.customer_name||o.customer}</span>
              <span style={{ fontWeight:700, fontSize:13, color:"#0f172a" }}>Ksh {(o.total||0).toLocaleString()}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function Restaurants() {
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [selected, setSelected] = useState(null);
  const [commission, setCommission] = useState({});

  useEffect(() => {
    api.fetchAdminRestaurants().then(data => { setRestaurants(Array.isArray(data)?data:[]); setLoading(false); }).catch(() => setLoading(false));
  }, []);

  async function updateStatus(id, status) {
    try {
      await api.updateRestaurantStatus(id, status, commission[id]);
      setRestaurants(prev => prev.map(r => r.id===id?{...r,status}:r));
      if (selected?.id===id) setSelected(prev => ({...prev,status}));
    } catch(e) { alert(e.message); }
  }

  const sCfg = { active:{label:"Active",color:"#16a34a",bg:"#f0fdf4"}, pending:{label:"Pending",color:"#d97706",bg:"#fffbeb"}, suspended:{label:"Suspended",color:"#dc2626",bg:"#fef2f2"} };
  const shown = restaurants.filter(r => {
    const mf = filter==="all"||r.status===filter;
    const ms = !search||r.name?.toLowerCase().includes(search.toLowerCase())||r.city?.toLowerCase().includes(search.toLowerCase());
    return mf&&ms;
  });

  return (
    <div style={{ display:"grid", gridTemplateColumns:selected?"1fr 340px":"1fr", gap:20 }}>
      <div>
        <div style={{ display:"flex", gap:10, marginBottom:20, flexWrap:"wrap" }}>
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search restaurants..." style={{ flex:1, minWidth:200, padding:"9px 14px", border:"1px solid #e2e8f0", borderRadius:10, fontSize:13, outline:"none" }}/>
          {["all","active","pending","suspended"].map(f => (
            <button key={f} onClick={() => setFilter(f)} style={{ padding:"8px 14px", borderRadius:8, border:"1.5px solid", borderColor:filter===f?"#2563eb":"#e2e8f0", background:filter===f?"#eff6ff":"white", color:filter===f?"#2563eb":"#64748b", fontSize:12, cursor:"pointer", textTransform:"capitalize" }}>
              {f==="all"?`All (${restaurants.length})`:`${f} (${restaurants.filter(r=>r.status===f).length})`}
            </button>
          ))}
        </div>
        {loading ? <div style={{ textAlign:"center", padding:40, color:"#64748b" }}>Loading restaurants...</div> : (
          <div style={{ background:"white", border:"1px solid #e2e8f0", borderRadius:14, overflow:"hidden" }}>
            {shown.map((r,i,arr) => {
              const s = sCfg[r.status]||sCfg.pending;
              return (
                <div key={r.id} onClick={() => setSelected(selected?.id===r.id?null:r)} style={{ padding:"14px 18px", borderBottom:i<arr.length-1?"1px solid #f8fafc":"none", display:"flex", alignItems:"center", gap:14, cursor:"pointer", background:selected?.id===r.id?"#f8fafc":"white", transition:"background 0.1s" }}>
                  <div style={{ width:42, height:42, borderRadius:10, background:"#eff6ff", display:"flex", alignItems:"center", justifyContent:"center", color:"#2563eb", fontWeight:700, fontSize:13, flexShrink:0 }}>{r.name?.substring(0,2)?.toUpperCase()}</div>
                  <div style={{ flex:1, minWidth:0 }}>
                    <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                      <span style={{ fontWeight:600, fontSize:14, color:"#0f172a" }}>{r.name}</span>
                      <span style={{ background:s.bg, color:s.color, borderRadius:100, padding:"2px 8px", fontSize:11, fontWeight:600 }}>{s.label}</span>
                    </div>
                    <p style={{ color:"#64748b", fontSize:12, margin:"2px 0 0" }}>{r.area&&r.city?`${r.area}, ${r.city}`:r.city||"—"} · {r.category||"—"}</p>
                  </div>
                  <div style={{ display:"flex", gap:20 }}>
                    {[["Orders",r.total_orders||0],["Revenue",`Ksh ${((r.total_revenue||0)/1000).toFixed(0)}k`],["⭐",r.rating>0?Number(r.rating).toFixed(1):"—"]].map(([k,v]) => (
                      <div key={k} style={{ textAlign:"right" }}>
                        <p style={{ fontWeight:700, fontSize:13, color:"#0f172a", margin:"0 0 2px" }}>{v}</p>
                        <p style={{ color:"#94a3b8", fontSize:11, margin:0 }}>{k}</p>
                      </div>
                    ))}
                  </div>
                  {r.status==="pending" && (
                    <div style={{ display:"flex", gap:8 }} onClick={e=>e.stopPropagation()}>
                      <button onClick={() => updateStatus(r.id,"active")} style={{ background:"#f0fdf4", border:"1px solid #bbf7d0", borderRadius:8, color:"#16a34a", padding:"6px 14px", fontSize:12, fontWeight:600, cursor:"pointer" }}>Approve</button>
                      <button onClick={() => updateStatus(r.id,"suspended")} style={{ background:"#fef2f2", border:"1px solid #fecaca", borderRadius:8, color:"#dc2626", padding:"6px 12px", fontSize:12, cursor:"pointer" }}>Reject</button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {selected && (
        <div style={{ background:"white", border:"1px solid #e2e8f0", borderRadius:14, padding:20, height:"fit-content", position:"sticky", top:88, boxShadow:"0 4px 16px rgba(0,0,0,0.06)" }}>
          <div style={{ display:"flex", justifyContent:"space-between", marginBottom:20 }}>
            <h3 style={{ fontSize:17, fontWeight:700, color:"#0f172a", margin:0 }}>{selected.name}</h3>
            <button onClick={() => setSelected(null)} style={{ background:"#f1f5f9", border:"none", borderRadius:8, width:30, height:30, cursor:"pointer", fontSize:16 }}>✕</button>
          </div>
          <div style={{ background:"#f8fafc", borderRadius:10, padding:"12px 14px", marginBottom:16 }}>
            {[["Owner",selected.owner_name||"—"],["Phone",selected.owner_phone||"—"],["Email",selected.owner_email||"—"],["City",selected.city||"—"],["Category",selected.category||"—"],["Commission",`${selected.commission_rate||15}%`]].map(([k,v]) => (
              <div key={k} style={{ display:"flex", justifyContent:"space-between", padding:"6px 0", borderBottom:"1px solid #e2e8f0" }}>
                <span style={{ color:"#64748b", fontSize:12 }}>{k}</span>
                <span style={{ color:"#374151", fontSize:13 }}>{v}</span>
              </div>
            ))}
          </div>
          <div style={{ marginBottom:14 }}>
            <label style={{ display:"block", fontSize:12, fontWeight:500, color:"#374151", marginBottom:6 }}>Commission rate (%)</label>
            <div style={{ display:"flex", gap:8 }}>
              <input type="number" min={5} max={30} value={commission[selected.id]??selected.commission_rate??15} onChange={e => setCommission(p=>({...p,[selected.id]:Number(e.target.value)}))} style={{ flex:1, padding:"9px 12px", border:"1px solid #e2e8f0", borderRadius:8, fontSize:14, outline:"none" }}/>
              <button onClick={() => updateStatus(selected.id,selected.status)} style={{ background:"#eff6ff", border:"1px solid #bfdbfe", borderRadius:8, color:"#2563eb", padding:"9px 14px", fontSize:12, fontWeight:600, cursor:"pointer" }}>Save</button>
            </div>
          </div>
          <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
            {selected.status==="active" && <button onClick={() => updateStatus(selected.id,"suspended")} style={{ background:"#fef2f2", border:"1px solid #fecaca", borderRadius:10, color:"#dc2626", padding:"11px", fontSize:13, fontWeight:600, cursor:"pointer" }}>Suspend restaurant</button>}
            {selected.status==="suspended" && <button onClick={() => updateStatus(selected.id,"active")} style={{ background:"#f0fdf4", border:"1px solid #bbf7d0", borderRadius:10, color:"#16a34a", padding:"11px", fontSize:13, fontWeight:600, cursor:"pointer" }}>Reactivate restaurant</button>}
            {selected.status==="pending" && <>
              <button onClick={() => updateStatus(selected.id,"active")} style={{ background:"linear-gradient(135deg,#2563eb,#1d4ed8)", border:"none", borderRadius:10, color:"white", padding:"11px", fontSize:13, fontWeight:700, cursor:"pointer" }}>Approve & activate</button>
              <button onClick={() => updateStatus(selected.id,"suspended")} style={{ background:"#fef2f2", border:"1px solid #fecaca", borderRadius:10, color:"#dc2626", padding:"11px", fontSize:13, cursor:"pointer" }}>Reject application</button>
            </>}
          </div>
        </div>
      )}
    </div>
  );
}

function Riders() {
  const [riders, setRiders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");
  const [showAdd, setShowAdd] = useState(false);
  const [newRider, setNewRider] = useState({ name:"", phone:"", city:"Nairobi", vehicle:"Motorbike" });

  useEffect(() => {
    api.fetchAllRiders().then(data => { setRiders(Array.isArray(data)?data:[]); setLoading(false); }).catch(() => setLoading(false));
  }, []);

  async function addRider() {
    if (!newRider.name||!newRider.phone) return;
    try {
      // First register the user then add as rider
      const user = await api.register(newRider.name, newRider.phone, "trampet123", "rider", newRider.city);
      const rider = await api.addRider({ user_id: user.user.id, ...newRider });
      setRiders(prev => [{ ...rider, name:newRider.name, phone:newRider.phone, status:"offline", deliveries:0, rating:0, earnings:0 }, ...prev]);
      setShowAdd(false); setNewRider({ name:"", phone:"", city:"Nairobi", vehicle:"Motorbike" });
    } catch(e) { alert(e.message); }
  }

  const sCfg = { available:{label:"Available",color:"#16a34a",bg:"#f0fdf4"}, delivering:{label:"On delivery",color:"#2563eb",bg:"#eff6ff"}, offline:{label:"Offline",color:"#94a3b8",bg:"#f1f5f9"} };
  const shown = filter==="all" ? riders : riders.filter(r=>r.status===filter);

  return (
    <div>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:14, marginBottom:24 }}>
        {[["Available",riders.filter(r=>r.status==="available").length,"#16a34a","✅"],["On delivery",riders.filter(r=>r.status==="delivering").length,"#2563eb","🛵"],["Offline",riders.filter(r=>r.status==="offline").length,"#94a3b8","💤"]].map(([label,val,color,icon]) => (
          <StatCard key={label} label={label} value={val} color={color} icon={icon} />
        ))}
      </div>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:16 }}>
        <div style={{ display:"flex", gap:8 }}>
          {["all","available","delivering","offline"].map(f => (
            <button key={f} onClick={() => setFilter(f)} style={{ padding:"7px 14px", borderRadius:8, border:"1.5px solid", borderColor:filter===f?"#2563eb":"#e2e8f0", background:filter===f?"#eff6ff":"white", color:filter===f?"#2563eb":"#64748b", fontSize:12, cursor:"pointer", textTransform:"capitalize" }}>
              {f==="all"?`All (${riders.length})`:f}
            </button>
          ))}
        </div>
        <button onClick={() => setShowAdd(true)} style={{ background:"linear-gradient(135deg,#2563eb,#1d4ed8)", border:"none", borderRadius:10, color:"white", padding:"9px 18px", fontSize:14, fontWeight:600, cursor:"pointer", boxShadow:"0 2px 8px rgba(37,99,235,0.25)" }}>+ Add rider</button>
      </div>
      {loading ? <div style={{ textAlign:"center", padding:40, color:"#64748b" }}>Loading riders...</div> : (
        <div style={{ background:"white", border:"1px solid #e2e8f0", borderRadius:14, overflow:"hidden" }}>
          {shown.length===0 ? <p style={{ padding:"32px", textAlign:"center", color:"#94a3b8" }}>No riders found</p> : shown.map((r,i,arr) => {
            const s = sCfg[r.status]||sCfg.offline;
            return (
              <div key={r.id} style={{ padding:"14px 18px", borderBottom:i<arr.length-1?"1px solid #f8fafc":"none", display:"flex", alignItems:"center", gap:14 }}>
                <div style={{ width:42, height:42, borderRadius:"50%", background:"#f1f5f9", display:"flex", alignItems:"center", justifyContent:"center", fontWeight:700, fontSize:14, color:"#64748b", flexShrink:0 }}>{(r.name||"R").split(" ").map(n=>n[0]).join("").substring(0,2)}</div>
                <div style={{ flex:1 }}>
                  <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                    <span style={{ fontWeight:600, fontSize:14, color:"#0f172a" }}>{r.name||"Rider"}</span>
                    <span style={{ background:s.bg, color:s.color, borderRadius:100, padding:"2px 8px", fontSize:11, fontWeight:600 }}>{s.label}</span>
                  </div>
                  <p style={{ color:"#64748b", fontSize:12, margin:"2px 0 0" }}>{r.city||"—"} · {r.vehicle||"Motorbike"} · {r.phone||"—"}</p>
                </div>
                <div style={{ display:"flex", gap:20 }}>
                  {[["Deliveries",r.deliveries||r.total_deliveries||0],["Rating",r.rating>0?`⭐${Number(r.rating).toFixed(1)}`:"New"],["Earned",`Ksh ${((r.earnings||0)/1000).toFixed(0)}k`]].map(([k,v]) => (
                    <div key={k} style={{ textAlign:"right" }}>
                      <p style={{ fontWeight:700, fontSize:13, color:"#0f172a", margin:"0 0 2px" }}>{v}</p>
                      <p style={{ color:"#94a3b8", fontSize:11, margin:0 }}>{k}</p>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {showAdd && (
        <div style={{ position:"fixed", inset:0, background:"rgba(0,0,0,0.4)", zIndex:200, display:"flex", alignItems:"center", justifyContent:"center", padding:24, backdropFilter:"blur(4px)" }}>
          <div style={{ background:"white", borderRadius:20, padding:"28px", width:"100%", maxWidth:420, boxShadow:"0 20px 60px rgba(0,0,0,0.15)" }}>
            <div style={{ display:"flex", justifyContent:"space-between", marginBottom:22 }}>
              <h2 style={{ fontSize:20, fontWeight:800, color:"#0f172a" }}>Add new rider</h2>
              <button onClick={() => setShowAdd(false)} style={{ background:"#f1f5f9", border:"none", borderRadius:8, width:34, height:34, cursor:"pointer", fontSize:18 }}>✕</button>
            </div>
            {[["Full name","name","text","James Otieno"],["Phone number","phone","tel","0712 345 678"]].map(([label,key,type,ph]) => (
              <div key={key} style={{ marginBottom:14 }}>
                <label style={{ display:"block", fontSize:13, fontWeight:500, color:"#374151", marginBottom:6 }}>{label}</label>
                <input value={newRider[key]} onChange={e => setNewRider(p=>({...p,[key]:e.target.value}))} type={type} placeholder={ph} style={{ width:"100%", padding:"11px 14px", border:"1px solid #e2e8f0", borderRadius:10, fontSize:14, outline:"none" }}/>
              </div>
            ))}
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12, marginBottom:22 }}>
              {[["City","city",["Nairobi","Mombasa","Kisumu","Nakuru","Eldoret"]],["Vehicle","vehicle",["Motorbike","Bicycle","Car"]]].map(([label,key,opts]) => (
                <div key={key}>
                  <label style={{ display:"block", fontSize:13, fontWeight:500, color:"#374151", marginBottom:6 }}>{label}</label>
                  <select value={newRider[key]} onChange={e => setNewRider(p=>({...p,[key]:e.target.value}))} style={{ width:"100%", padding:"11px 14px", border:"1px solid #e2e8f0", borderRadius:10, fontSize:14, outline:"none", background:"white" }}>
                    {opts.map(o => <option key={o}>{o}</option>)}
                  </select>
                </div>
              ))}
            </div>
            <div style={{ display:"flex", gap:10 }}>
              <button onClick={() => setShowAdd(false)} style={{ flex:1, background:"#f1f5f9", border:"none", borderRadius:10, color:"#64748b", padding:"12px", cursor:"pointer", fontWeight:500 }}>Cancel</button>
              <button onClick={addRider} style={{ flex:2, background:"linear-gradient(135deg,#2563eb,#1d4ed8)", border:"none", borderRadius:10, color:"white", padding:"12px", fontWeight:700, cursor:"pointer" }}>Add rider</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [riders, setRiders] = useState([]);

  useEffect(() => {
    Promise.all([api.fetchAdminOrders(), api.fetchAllRiders()])
      .then(([o,r]) => { setOrders(Array.isArray(o)?o:[]); setRiders(Array.isArray(r)?r:[]); })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  async function assign(orderId, riderId) {
    try { await api.assignRider(orderId, riderId); setOrders(prev => prev.map(o => o.id===orderId?{...o,status:"assigned"}:o)); }
    catch(e) { alert(e.message); }
  }

  const sCfg = { pending:{color:"#d97706",label:"Pending"}, accepted:{color:"#2563eb",label:"Accepted"}, preparing:{color:"#7c3aed",label:"Preparing"}, ready:{color:"#0891b2",label:"Ready"}, assigned:{color:"#d97706",label:"Assigned"}, picked_up:{color:"#2563eb",label:"Picked up"}, delivered:{color:"#16a34a",label:"Delivered"}, cancelled:{color:"#dc2626",label:"Cancelled"} };
  const shown = orders.filter(o => {
    const mf = filter==="all"||o.status===filter;
    const ms = !search||o.id?.toLowerCase().includes(search.toLowerCase())||o.customer_name?.toLowerCase().includes(search.toLowerCase())||o.restaurant_name?.toLowerCase().includes(search.toLowerCase());
    return mf&&ms;
  });

  return (
    <div>
      <div style={{ display:"flex", gap:10, marginBottom:20, flexWrap:"wrap" }}>
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search by order ID, customer, restaurant..." style={{ flex:1, minWidth:240, padding:"9px 14px", border:"1px solid #e2e8f0", borderRadius:10, fontSize:13, outline:"none" }}/>
        {["all","pending","preparing","ready","delivered","cancelled"].map(f => (
          <button key={f} onClick={() => setFilter(f)} style={{ padding:"8px 14px", borderRadius:8, border:"1.5px solid", borderColor:filter===f?"#2563eb":"#e2e8f0", background:filter===f?"#eff6ff":"white", color:filter===f?"#2563eb":"#64748b", fontSize:12, cursor:"pointer", textTransform:"capitalize" }}>
            {f==="all"?`All (${orders.length})`:f}
          </button>
        ))}
      </div>

      <div style={{ background:"#f8fafc", border:"1px solid #e2e8f0", borderRadius:10, padding:"10px 16px", marginBottom:16, display:"flex", gap:24 }}>
        <span style={{ fontSize:13, color:"#64748b" }}>Showing <strong style={{ color:"#0f172a" }}>{shown.length}</strong> orders</span>
        <span style={{ fontSize:13, color:"#64748b" }}>Revenue: <strong style={{ color:"#0f172a" }}>Ksh {shown.reduce((s,o)=>s+(o.total||0),0).toLocaleString()}</strong></span>
        <span style={{ fontSize:13, color:"#64748b" }}>Commission: <strong style={{ color:"#16a34a" }}>Ksh {shown.reduce((s,o)=>s+(o.commission||0),0).toLocaleString()}</strong></span>
      </div>

      {loading ? <div style={{ textAlign:"center", padding:40, color:"#64748b" }}>Loading orders...</div> : (
        <div style={{ background:"white", border:"1px solid #e2e8f0", borderRadius:14, overflow:"hidden" }}>
          <table style={{ width:"100%", borderCollapse:"collapse" }}>
            <thead><tr style={{ background:"#f8fafc" }}>
              {["Order ID","Restaurant","Customer","Total","Commission","Payment","Status","Rider"].map(h => <th key={h} style={{ padding:"10px 16px", textAlign:"left", fontSize:11, fontWeight:600, color:"#64748b", textTransform:"uppercase", letterSpacing:0.5, borderBottom:"1px solid #e2e8f0" }}>{h}</th>)}
            </tr></thead>
            <tbody>
              {shown.slice(0,50).map((o,i,arr) => {
                const s = sCfg[o.status]||{color:"#64748b",label:o.status};
                const availRiders = riders.filter(r=>r.status==="available");
                return (
                  <tr key={o.id} style={{ borderBottom:i<arr.length-1?"1px solid #f8fafc":"none" }}>
                    <td style={{ padding:"11px 16px", fontSize:13, color:"#2563eb", fontFamily:"monospace", fontWeight:600 }}>{o.id}</td>
                    <td style={{ padding:"11px 16px", fontSize:13, color:"#374151" }}>{o.restaurant_name||"—"}</td>
                    <td style={{ padding:"11px 16px", fontSize:13, color:"#64748b" }}>{o.customer_name||"—"}</td>
                    <td style={{ padding:"11px 16px", fontSize:13, fontWeight:700, color:"#0f172a" }}>Ksh {(o.total||0).toLocaleString()}</td>
                    <td style={{ padding:"11px 16px", fontSize:13, color:"#16a34a", fontWeight:600 }}>Ksh {(o.commission||0).toLocaleString()}</td>
                    <td style={{ padding:"11px 16px", fontSize:12, color:o.payment_method==="mpesa"?"#2563eb":"#64748b" }}>{o.payment_method||"—"}</td>
                    <td style={{ padding:"11px 16px" }}><span style={{ background:`${s.color}15`, color:s.color, borderRadius:100, padding:"3px 10px", fontSize:11, fontWeight:700, border:`1px solid ${s.color}33` }}>{s.label}</span></td>
                    <td style={{ padding:"11px 16px" }}>
                      {o.status==="ready" && availRiders.length > 0 ? (
                        <select onChange={e => e.target.value && assign(o.id, e.target.value)} defaultValue="" style={{ padding:"5px 10px", border:"1px solid #e2e8f0", borderRadius:8, fontSize:12, cursor:"pointer", color:"#374151", background:"white" }}>
                          <option value="">Assign rider</option>
                          {availRiders.map(r => <option key={r.id} value={r.user_id||r.id}>{r.name}</option>)}
                        </select>
                      ) : <span style={{ color:"#94a3b8", fontSize:12 }}>{o.rider_name||"—"}</span>}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

function Payouts() {
  const [tab, setTab] = useState("restaurants");
  const [rPayouts, setRPayouts] = useState([]);
  const [riderPayouts, setRiderPayouts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [paid, setPaid] = useState({});

  useEffect(() => {
    Promise.all([api.fetchRestaurantPayouts(), api.fetchRiderPayouts()])
      .then(([r,ri]) => { setRPayouts(Array.isArray(r)?r:[]); setRiderPayouts(Array.isArray(ri)?ri:[]); })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const totalRestNet = rPayouts.reduce((s,r)=>s+(Number(r.net_payout)||0),0);
  const totalRiderEarnings = riderPayouts.reduce((s,r)=>s+(Number(r.earnings_today)||0),0);
  const totalCommission = rPayouts.reduce((s,r)=>s+(Number(r.commission_deducted)||0),0);

  return (
    <div>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:14, marginBottom:28 }}>
        <StatCard label="Commission collected" value={`Ksh ${totalCommission.toLocaleString()}`} color="#16a34a" icon="🏦" sub="This week" />
        <StatCard label="Restaurant payouts due" value={`Ksh ${totalRestNet.toLocaleString()}`} color="#2563eb" icon="🍽️" sub="This week" />
        <StatCard label="Rider payouts due" value={`Ksh ${totalRiderEarnings.toLocaleString()}`} color="#7c3aed" icon="🛵" sub="Today" />
      </div>

      <div style={{ background:"#fffbeb", border:"1px solid #fde68a", borderRadius:12, padding:"12px 18px", marginBottom:24, display:"flex", gap:10 }}>
        <span>📅</span>
        <p style={{ color:"#92400e", fontSize:13, margin:0 }}>Restaurant payouts every <strong>Friday via M-Pesa</strong>. Rider earnings paid <strong>daily at end of shift</strong>.</p>
      </div>

      <div style={{ display:"flex", gap:4, marginBottom:20, background:"#f1f5f9", padding:4, borderRadius:10, width:"fit-content" }}>
        {[["restaurants","Restaurants"],["riders","Riders"]].map(([val,label]) => (
          <button key={val} onClick={() => setTab(val)} style={{ padding:"8px 22px", borderRadius:8, border:"none", background:tab===val?"white":"transparent", color:tab===val?"#0f172a":"#64748b", fontSize:13, fontWeight:tab===val?600:400, cursor:"pointer", boxShadow:tab===val?"0 1px 3px rgba(0,0,0,0.08)":"none" }}>{label}</button>
        ))}
      </div>

      {loading ? <div style={{ textAlign:"center", padding:40, color:"#64748b" }}>Loading payouts...</div> : (
        <div style={{ background:"white", border:"1px solid #e2e8f0", borderRadius:14, overflow:"hidden" }}>
          {tab==="restaurants" ? (
            <table style={{ width:"100%", borderCollapse:"collapse" }}>
              <thead><tr style={{ background:"#f8fafc" }}>
                {["Restaurant","Orders","Revenue","Commission","Net payout","Action"].map(h => <th key={h} style={{ padding:"10px 16px", textAlign:"left", fontSize:11, fontWeight:600, color:"#64748b", textTransform:"uppercase", letterSpacing:0.5, borderBottom:"1px solid #e2e8f0" }}>{h}</th>)}
              </tr></thead>
              <tbody>
                {rPayouts.length===0 ? <tr><td colSpan={6} style={{ padding:"32px", textAlign:"center", color:"#94a3b8" }}>No payout data</td></tr>
                : rPayouts.map((r,i,arr) => {
                  const isPaid = paid[r.id];
                  return (
                    <tr key={r.id} style={{ borderBottom:i<arr.length-1?"1px solid #f8fafc":"none" }}>
                      <td style={{ padding:"13px 16px" }}><p style={{ fontWeight:600, fontSize:14, color:"#0f172a", margin:"0 0 2px" }}>{r.name}</p><p style={{ color:"#64748b", fontSize:12, margin:0 }}>{r.city} · {r.owner_phone||"—"}</p></td>
                      <td style={{ padding:"13px 16px", fontSize:13, color:"#374151" }}>{r.order_count||0}</td>
                      <td style={{ padding:"13px 16px", fontSize:13, color:"#374151" }}>Ksh {Number(r.gross_revenue||0).toLocaleString()}</td>
                      <td style={{ padding:"13px 16px", fontSize:13, color:"#dc2626", fontWeight:500 }}>− Ksh {Number(r.commission_deducted||0).toLocaleString()}</td>
                      <td style={{ padding:"13px 16px", fontSize:14, fontWeight:800, color:"#16a34a" }}>Ksh {Number(r.net_payout||0).toLocaleString()}</td>
                      <td style={{ padding:"13px 16px" }}>
                        <button onClick={() => setPaid(p=>({...p,[r.id]:true}))} style={{ background:isPaid?"#f0fdf4":"linear-gradient(135deg,#2563eb,#1d4ed8)", border:isPaid?"1px solid #bbf7d0":"none", borderRadius:8, color:isPaid?"#16a34a":"white", padding:"7px 16px", fontSize:12, fontWeight:600, cursor:isPaid?"default":"pointer", boxShadow:isPaid?"none":"0 2px 6px rgba(37,99,235,0.2)" }}>
                          {isPaid?"✓ Paid":"Pay now"}
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          ) : (
            <table style={{ width:"100%", borderCollapse:"collapse" }}>
              <thead><tr style={{ background:"#f8fafc" }}>
                {["Rider","City","Deliveries","Earnings today","Action"].map(h => <th key={h} style={{ padding:"10px 16px", textAlign:"left", fontSize:11, fontWeight:600, color:"#64748b", textTransform:"uppercase", letterSpacing:0.5, borderBottom:"1px solid #e2e8f0" }}>{h}</th>)}
              </tr></thead>
              <tbody>
                {riderPayouts.length===0 ? <tr><td colSpan={5} style={{ padding:"32px", textAlign:"center", color:"#94a3b8" }}>No rider payout data</td></tr>
                : riderPayouts.map((r,i,arr) => {
                  const isPaid = paid[`rider-${r.id}`];
                  return (
                    <tr key={r.id} style={{ borderBottom:i<arr.length-1?"1px solid #f8fafc":"none" }}>
                      <td style={{ padding:"13px 16px" }}><p style={{ fontWeight:600, fontSize:14, color:"#0f172a", margin:"0 0 2px" }}>{r.name}</p><p style={{ color:"#64748b", fontSize:12, margin:0 }}>{r.phone}</p></td>
                      <td style={{ padding:"13px 16px", fontSize:13, color:"#374151" }}>{r.city}</td>
                      <td style={{ padding:"13px 16px", fontSize:13, color:"#374151" }}>{r.deliveries_today||0}</td>
                      <td style={{ padding:"13px 16px", fontSize:14, fontWeight:800, color:"#16a34a" }}>Ksh {Number(r.earnings_today||0).toLocaleString()}</td>
                      <td style={{ padding:"13px 16px" }}>
                        <button onClick={() => setPaid(p=>({...p,[`rider-${r.id}`]:true}))} style={{ background:isPaid?"#f0fdf4":"#eff6ff", border:isPaid?"1px solid #bbf7d0":"1px solid #bfdbfe", borderRadius:8, color:isPaid?"#16a34a":"#2563eb", padding:"7px 14px", fontSize:12, fontWeight:600, cursor:isPaid?"default":"pointer" }}>
                          {isPaid?"✓ Paid":"Pay"}
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>
      )}
    </div>
  );
}

function Login({ onLogin }) {
  const [email, setEmail] = useState(""); const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false); const [error, setError] = useState("");

  async function handle() {
    setLoading(true); setError("");
    try { await api.login(email, password); onLogin(); }
    catch(e) { setError(e.message); }
    finally { setLoading(false); }
  }

  return (
    <div style={{ minHeight:"100vh", background:"linear-gradient(135deg,#f8fafc,#eff6ff)", display:"flex", alignItems:"center", justifyContent:"center", padding:24 }}>
      <div style={{ width:"100%", maxWidth:400 }}>
        <div style={{ textAlign:"center", marginBottom:32 }}>
          <div style={{ width:60, height:60, borderRadius:18, background:"linear-gradient(135deg,#2563eb,#1d4ed8)", display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto 14px", color:"white", fontWeight:800, fontSize:24, boxShadow:"0 4px 20px rgba(37,99,235,0.3)" }}>T</div>
          <h1 style={{ fontSize:28, fontWeight:800, color:"#0f172a", margin:"0 0 4px" }}>trampet</h1>
          <p style={{ color:"#2563eb", fontSize:12, fontWeight:700, textTransform:"uppercase", letterSpacing:1 }}>Admin Console</p>
        </div>
        <div style={{ background:"white", border:"1px solid #e2e8f0", borderRadius:20, padding:"32px 28px", boxShadow:"0 8px 32px rgba(0,0,0,0.08)" }}>
          <h2 style={{ fontSize:20, fontWeight:800, color:"#0f172a", margin:"0 0 24px" }}>Sign in</h2>
          {error && <div style={{ background:"#fef2f2", border:"1px solid #fecaca", borderRadius:10, padding:"10px 14px", color:"#dc2626", fontSize:13, marginBottom:16 }}>{error}</div>}
          {[["Phone number",email,setEmail,"tel","0712 345 678"],["Password",password,setPassword,"password","••••••••"]].map(([label,val,setter,type,ph]) => (
            <div key={label} style={{ marginBottom:16 }}>
              <label style={{ display:"block", fontSize:13, fontWeight:500, color:"#374151", marginBottom:6 }}>{label}</label>
              <input value={val} onChange={e => setter(e.target.value)} type={type} placeholder={ph} onKeyDown={e => e.key==="Enter"&&handle()} style={{ width:"100%", padding:"12px 14px", border:"1px solid #e2e8f0", borderRadius:10, fontSize:14, outline:"none" }} onFocus={e => e.target.style.borderColor="#2563eb"} onBlur={e => e.target.style.borderColor="#e2e8f0"}/>
            </div>
          ))}
          <button onClick={handle} disabled={loading} style={{ width:"100%", background:loading?"#93c5fd":"linear-gradient(135deg,#2563eb,#1d4ed8)", border:"none", borderRadius:12, padding:"14px", color:"white", fontSize:15, fontWeight:700, cursor:loading?"not-allowed":"pointer", marginTop:4, boxShadow:"0 4px 16px rgba(37,99,235,0.3)" }}>
            {loading?"Signing in...":"Sign in to console"}
          </button>
        </div>
      </div>
    </div>
  );
}
