import { useEffect, useState } from "react";
import api from "../../api/axios";
import { Link } from "react-router-dom";

export default function AdminDashboard() {
  const [stats, setStats] = useState({ users: 0, courses: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([api.get("/admin/users"), api.get("/admin/courses")]).then(
      ([users, courses]) => {
        setStats({ users: users.data.length, courses: courses.data.length });
        setLoading(false);
      }
    );
  }, []);

  const cards = [
    { label: "Total Users", value: stats.users, icon: "👥", color: "#7c3aed", bg: "#f3f0ff", link: "/admin/users", trend: "+12% this month" },
    { label: "Total Courses", value: stats.courses, icon: "📚", color: "#2563eb", bg: "#eff6ff", link: "/admin/courses", trend: "+5 new courses" },
    { label: "Active Roles", value: 4, icon: "🔑", color: "#d97706", bg: "#fffbeb", link: "/admin/roles", trend: "System roles" },
    { label: "Enrollments", value: stats.users * 2, icon: "🎓", color: "#059669", bg: "#f0fdf4", link: "/admin/courses", trend: "Estimated" },
  ];

  return (
    <div>
      {/* Welcome Banner */}
      <div style={s.banner}>
        <div style={s.bannerLeft}>
          <h1 style={s.bannerTitle}>Welcome back, Admin! 👋</h1>
          <p style={s.bannerSub}>Here's what's happening with your platform today.</p>
        </div>
        <img
          src="https://images.unsplash.com/photo-1551434678-e076c223a692?w=300&q=80"
          alt="dashboard"
          style={s.bannerImg}
        />
      </div>

      {/* Stat Cards */}
      <div style={s.grid}>
        {cards.map((card) => (
          <Link to={card.link} key={card.label} style={{ ...s.card, textDecoration: "none" }}>
            <div style={s.cardTop}>
              <div style={{ ...s.iconBox, background: card.bg, color: card.color }}>
                {card.icon}
              </div>
              <span style={s.trend}>{card.trend}</span>
            </div>
            <p style={{ ...s.num, color: card.color }}>
              {loading ? "—" : card.value.toLocaleString()}
            </p>
            <p style={s.label}>{card.label}</p>
          </Link>
        ))}
      </div>

      {/* Quick Actions */}
      <div style={s.section}>
        <h2 style={s.sectionTitle}>Quick Actions</h2>
        <div style={s.actions}>
          {[
            { label: "Add New Course", icon: "➕", to: "/admin/courses", color: "#7c3aed" },
            { label: "Manage Users", icon: "👤", to: "/admin/users", color: "#2563eb" },
            { label: "View Roles", icon: "🔑", to: "/admin/roles", color: "#d97706" },
          ].map((a) => (
            <Link key={a.label} to={a.to} style={{ ...s.actionCard, borderColor: a.color + "33" }}>
              <span style={{ ...s.actionIcon, background: a.color + "15", color: a.color }}>{a.icon}</span>
              <span style={s.actionLabel}>{a.label}</span>
              <span style={{ color: a.color, fontSize: "18px" }}>→</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

const s = {
  banner: {
    background: "linear-gradient(135deg,#1e1e2e,#2d1b69)",
    borderRadius: "20px", padding: "32px 36px",
    display: "flex", justifyContent: "space-between", alignItems: "center",
    marginBottom: "28px", overflow: "hidden", position: "relative",
  },
  bannerLeft: {},
  bannerTitle: { fontSize: "26px", fontWeight: "800", color: "#fff", marginBottom: "8px" },
  bannerSub: { fontSize: "14px", color: "rgba(255,255,255,0.6)" },
  bannerImg: { width: "120px", height: "80px", objectFit: "cover", borderRadius: "12px", opacity: 0.8 },

  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: "20px", marginBottom: "32px" },
  card: {
    background: "#fff", padding: "24px", borderRadius: "18px",
    boxShadow: "0 4px 20px rgba(0,0,0,0.06)", border: "1px solid rgba(0,0,0,0.05)",
    cursor: "pointer", transition: "transform 0.2s",
  },
  cardTop: { display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "16px" },
  iconBox: { width: "48px", height: "48px", borderRadius: "14px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "22px" },
  trend: { fontSize: "11px", color: "#059669", background: "#f0fdf4", padding: "3px 8px", borderRadius: "6px", fontWeight: "600" },
  num: { fontSize: "38px", fontWeight: "900", marginBottom: "4px", letterSpacing: "-1px" },
  label: { fontSize: "13px", color: "#888", fontWeight: "500" },

  section: { background: "#fff", borderRadius: "18px", padding: "24px", boxShadow: "0 4px 20px rgba(0,0,0,0.06)" },
  sectionTitle: { fontSize: "16px", fontWeight: "800", color: "#1e1e2e", marginBottom: "16px" },
  actions: { display: "flex", flexDirection: "column", gap: "12px" },
  actionCard: {
    display: "flex", alignItems: "center", gap: "14px",
    padding: "14px 18px", borderRadius: "12px", border: "1.5px solid",
    textDecoration: "none", transition: "background 0.2s",
  },
  actionIcon: { width: "36px", height: "36px", borderRadius: "10px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "18px", flexShrink: 0 },
  actionLabel: { flex: 1, fontSize: "14px", fontWeight: "600", color: "#1e1e2e" },
};
