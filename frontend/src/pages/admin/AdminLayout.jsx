import { Link, Outlet, useLocation } from "react-router-dom";

const links = [
  { to: "/admin", label: "Dashboard", icon: "📊", exact: true },
  { to: "/admin/users", label: "Manage Users", icon: "👥" },
  { to: "/admin/roles", label: "Manage Roles", icon: "🔑" },
  { to: "/admin/courses", label: "Manage Courses", icon: "📚" },
];

export default function AdminLayout() {
  const { pathname } = useLocation();

  const isActive = (to, exact) =>
    exact ? pathname === to : pathname.startsWith(to);

  return (
    <div style={s.wrapper}>
      <aside style={s.sidebar}>
        <div style={s.sideHeader}>
          <div style={s.sideIcon}>⚙️</div>
          <div>
            <p style={s.sideTitle}>Admin Panel</p>
            <p style={s.sideSub}>Management Console</p>
          </div>
        </div>
        <div style={s.sideNav}>
          {links.map((l) => {
            const active = isActive(l.to, l.exact);
            return (
              <Link key={l.to} to={l.to} style={{ ...s.sideLink, ...(active ? s.sideLinkActive : {}) }}>
                <span style={s.sideLinkIcon}>{l.icon}</span>
                <span>{l.label}</span>
                {active && <span style={s.activeIndicator} />}
              </Link>
            );
          })}
        </div>
        <div style={s.sideFooter}>
          <Link to="/" style={s.backLink}>← Back to Site</Link>
        </div>
      </aside>
      <main style={s.main}>
        <Outlet />
      </main>
    </div>
  );
}

const s = {
  wrapper: { display: "flex", minHeight: "calc(100vh - 68px)" },
  sidebar: {
    width: "240px", background: "linear-gradient(180deg,#0a061e 0%,#1a0a3e 100%)",
    display: "flex", flexDirection: "column", flexShrink: 0,
    borderRight: "1px solid rgba(124,58,237,0.2)",
  },
  sideHeader: {
    display: "flex", alignItems: "center", gap: "12px",
    padding: "24px 20px", borderBottom: "1px solid rgba(255,255,255,0.06)",
  },
  sideIcon: {
    width: "40px", height: "40px", background: "linear-gradient(135deg,#7c3aed,#a855f7)",
    borderRadius: "12px", display: "flex", alignItems: "center", justifyContent: "center",
    fontSize: "20px", flexShrink: 0,
  },
  sideTitle: { color: "#fff", fontWeight: "700", fontSize: "14px" },
  sideSub: { color: "rgba(255,255,255,0.4)", fontSize: "11px", marginTop: "2px" },
  sideNav: { flex: 1, padding: "16px 12px", display: "flex", flexDirection: "column", gap: "4px" },
  sideLink: {
    display: "flex", alignItems: "center", gap: "12px",
    color: "rgba(255,255,255,0.55)", textDecoration: "none",
    padding: "11px 14px", borderRadius: "12px", fontSize: "14px", fontWeight: "500",
    position: "relative", transition: "all 0.2s",
  },
  sideLinkActive: {
    background: "rgba(124,58,237,0.2)", color: "#c4b5fd",
    border: "1px solid rgba(124,58,237,0.3)",
  },
  sideLinkIcon: { fontSize: "18px", width: "22px", textAlign: "center" },
  activeIndicator: {
    position: "absolute", right: "12px", width: "6px", height: "6px",
    background: "#a78bfa", borderRadius: "50%",
  },
  sideFooter: { padding: "16px 20px", borderTop: "1px solid rgba(255,255,255,0.06)" },
  backLink: { color: "rgba(255,255,255,0.4)", fontSize: "13px", textDecoration: "none", fontWeight: "500" },
  main: { flex: 1, padding: "36px", background: "#f8f7ff", overflowY: "auto" },
};
