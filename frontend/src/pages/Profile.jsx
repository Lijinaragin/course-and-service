import { useEffect, useState } from "react";
import api from "../api/axios";

const COURSE_IMGS = [
  "https://images.unsplash.com/photo-1547658719-da2b51169166?w=200&q=80",
  "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=200&q=80",
  "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=200&q=80",
  "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=200&q=80",
];

const roleLabels = { super_admin: "Super Admin", admin: "Admin", instructor: "Instructor", student: "Student" };
const roleColors = { super_admin: "#dc2626", admin: "#d97706", instructor: "#2563eb", student: "#7c3aed" };

export default function Profile() {
  const [profile, setProfile] = useState(null);
  const [form, setForm] = useState({ name: "", password: "" });
  const [msg, setMsg] = useState({ text: "", type: "success" });
  const [editing, setEditing] = useState(false);

  useEffect(() => {
    api.get("/user/profile").then(({ data }) => {
      setProfile(data);
      setForm({ name: data.name, password: "" });
    });
  }, []);

  const handleUpdate = async (e) => {
    e.preventDefault();
    setMsg({ text: "", type: "success" });
    try {
      const payload = { name: form.name };
      if (form.password) payload.password = form.password;
      await api.put("/user/profile", payload);
      setProfile((p) => ({ ...p, name: form.name }));
      setMsg({ text: "Profile updated successfully! ✅", type: "success" });
      setForm((f) => ({ ...f, password: "" }));
      setEditing(false);
    } catch (err) {
      setMsg({ text: err.response?.data?.message || "Update failed", type: "error" });
    }
    setTimeout(() => setMsg({ text: "", type: "success" }), 3000);
  };

  if (!profile) return (
    <div style={s.loadingWrap}>
      <div style={s.spinner} />
    </div>
  );

  const roleName = profile.role?.name || "student";
  const roleColor = roleColors[roleName] || "#7c3aed";
  const roleLabel = roleLabels[roleName] || roleName;
  const initials = profile.name?.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2);

  return (
    <div style={s.page}>
      {/* Profile Header */}
      <div style={s.header}>
        <div style={s.headerOverlay}>
          <div style={s.headerContent}>
            <div style={s.avatarWrap}>
              <div style={s.avatar}>{initials}</div>
              <div style={{ ...s.roleDot, background: roleColor }} />
            </div>
            <div style={s.headerInfo}>
              <h1 style={s.name}>{profile.name}</h1>
              <p style={s.email}>{profile.email}</p>
              <span style={{ ...s.roleBadge, background: roleColor + "22", color: roleColor, borderColor: roleColor + "44" }}>
                {roleLabel}
              </span>
            </div>
            <div style={s.headerStats}>
              <div style={s.hStat}>
                <span style={s.hStatNum}>{profile.enrollments.length}</span>
                <span style={s.hStatLabel}>Enrolled</span>
              </div>
              <div style={s.hStatDivider} />
              <div style={s.hStat}>
                <span style={s.hStatNum}>{profile.enrollments.filter(e => e.course?.price === 0).length}</span>
                <span style={s.hStatLabel}>Free</span>
              </div>
              <div style={s.hStatDivider} />
              <div style={s.hStat}>
                <span style={s.hStatNum}>{profile.enrollments.filter(e => e.course?.price > 0).length}</span>
                <span style={s.hStatLabel}>Paid</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div style={s.body}>
        {/* Edit Profile Card */}
        <div style={s.card}>
          <div style={s.cardHeader}>
            <h2 style={s.cardTitle}>Profile Settings</h2>
            {!editing && (
              <button style={s.editBtn} onClick={() => setEditing(true)}>✏️ Edit</button>
            )}
          </div>

          {msg.text && (
            <div style={{ ...s.msgBox, background: msg.type === "error" ? "#fef2f2" : "#f0fdf4", color: msg.type === "error" ? "#dc2626" : "#16a34a", borderColor: msg.type === "error" ? "#fecaca" : "#bbf7d0" }}>
              {msg.text}
            </div>
          )}

          {editing ? (
            <form onSubmit={handleUpdate} style={s.form}>
              <div style={s.fieldGroup}>
                <label style={s.label}>Full Name</label>
                <div style={s.inputWrap}>
                  <span style={s.inputIcon}>👤</span>
                  <input style={s.input} type="text" value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })} />
                </div>
              </div>
              <div style={s.fieldGroup}>
                <label style={s.label}>New Password <span style={{ color: "#aaa", fontWeight: "400" }}>(optional)</span></label>
                <div style={s.inputWrap}>
                  <span style={s.inputIcon}>🔒</span>
                  <input style={s.input} type="password" placeholder="Leave blank to keep current"
                    value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
                </div>
              </div>
              <div style={{ display: "flex", gap: "12px" }}>
                <button style={s.btnSave} type="submit">Save Changes</button>
                <button style={s.btnCancel} type="button" onClick={() => { setEditing(false); setForm({ name: profile.name, password: "" }); }}>Cancel</button>
              </div>
            </form>
          ) : (
            <div style={s.infoGrid}>
              <div style={s.infoItem}>
                <span style={s.infoLabel}>Full Name</span>
                <span style={s.infoValue}>{profile.name}</span>
              </div>
              <div style={s.infoItem}>
                <span style={s.infoLabel}>Email</span>
                <span style={s.infoValue}>{profile.email}</span>
              </div>
              <div style={s.infoItem}>
                <span style={s.infoLabel}>Role</span>
                <span style={{ ...s.infoValue, color: roleColor, fontWeight: "700" }}>{roleLabel}</span>
              </div>
              <div style={s.infoItem}>
                <span style={s.infoLabel}>Courses Enrolled</span>
                <span style={s.infoValue}>{profile.enrollments.length}</span>
              </div>
            </div>
          )}
        </div>

        {/* Enrollments */}
        {profile.enrollments.length > 0 && (
          <div style={s.card}>
            <div style={s.cardHeader}>
              <h2 style={s.cardTitle}>My Courses</h2>
              <span style={s.countBadge}>{profile.enrollments.length}</span>
            </div>
            <div style={s.enrollGrid}>
              {profile.enrollments.map((e, i) => (
                <div key={e.id} style={s.enrollCard}>
                  <img src={COURSE_IMGS[i % COURSE_IMGS.length]} alt={e.course.title} style={s.enrollImg} />
                  <div style={s.enrollInfo}>
                    <h4 style={s.enrollTitle}>{e.course.title}</h4>
                    <div style={s.enrollMeta}>
                      <span style={s.enrollInstructor}>👨🏫 {e.course.instructor || "Unknown"}</span>
                      <span style={{ ...s.enrollPrice, color: e.course.price === 0 ? "#059669" : "#7c3aed" }}>
                        {e.course.price === 0 ? "Free" : `₹${e.course.price}`}
                      </span>
                    </div>
                    <div style={s.progressBar}>
                      <div style={{ ...s.progressFill, width: `${30 + (i * 17) % 70}%` }} />
                    </div>
                    <span style={s.progressLabel}>{30 + (i * 17) % 70}% complete</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

const s = {
  loadingWrap: { display: "flex", alignItems: "center", justifyContent: "center", minHeight: "60vh" },
  spinner: { width: "40px", height: "40px", border: "4px solid #ede9fe", borderTop: "4px solid #7c3aed", borderRadius: "50%" },

  page: { background: "#f8f7ff", minHeight: "100vh" },
  header: {
    backgroundImage: "url('https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1400&q=80')",
    backgroundSize: "cover", backgroundPosition: "center",
  },
  headerOverlay: {
    background: "linear-gradient(135deg,rgba(10,6,30,0.92),rgba(76,29,149,0.85))",
    padding: "48px 80px",
  },
  headerContent: { display: "flex", alignItems: "center", gap: "28px", flexWrap: "wrap" },
  avatarWrap: { position: "relative" },
  avatar: {
    width: "88px", height: "88px", borderRadius: "50%",
    background: "linear-gradient(135deg,#7c3aed,#a855f7)",
    display: "flex", alignItems: "center", justifyContent: "center",
    fontSize: "32px", fontWeight: "800", color: "#fff",
    border: "4px solid rgba(255,255,255,0.2)",
    boxShadow: "0 8px 32px rgba(124,58,237,0.4)",
  },
  roleDot: {
    position: "absolute", bottom: "4px", right: "4px",
    width: "18px", height: "18px", borderRadius: "50%",
    border: "3px solid #fff",
  },
  headerInfo: { flex: 1 },
  name: { fontSize: "28px", fontWeight: "800", color: "#fff", marginBottom: "4px" },
  email: { fontSize: "14px", color: "rgba(255,255,255,0.65)", marginBottom: "10px" },
  roleBadge: {
    display: "inline-block", padding: "4px 14px", borderRadius: "20px",
    fontSize: "12px", fontWeight: "700", border: "1px solid",
  },
  headerStats: { display: "flex", alignItems: "center", gap: "24px" },
  hStat: { display: "flex", flexDirection: "column", alignItems: "center", gap: "2px" },
  hStatNum: { fontSize: "26px", fontWeight: "800", color: "#fff" },
  hStatLabel: { fontSize: "11px", color: "rgba(255,255,255,0.55)", fontWeight: "500" },
  hStatDivider: { width: "1px", height: "40px", background: "rgba(255,255,255,0.15)" },

  body: { padding: "32px 80px", display: "flex", flexDirection: "column", gap: "24px", maxWidth: "1000px" },
  card: {
    background: "#fff", borderRadius: "20px", padding: "28px",
    boxShadow: "0 4px 24px rgba(0,0,0,0.06)", border: "1px solid rgba(0,0,0,0.05)",
  },
  cardHeader: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "24px" },
  cardTitle: { fontSize: "18px", fontWeight: "800", color: "#1e1e2e" },
  editBtn: {
    background: "#f3f0ff", color: "#7c3aed", border: "1.5px solid #ede9fe",
    padding: "8px 18px", borderRadius: "10px", cursor: "pointer",
    fontSize: "13px", fontWeight: "700", fontFamily: "Inter, sans-serif",
  },
  countBadge: {
    background: "linear-gradient(135deg,#7c3aed,#a855f7)", color: "#fff",
    padding: "4px 12px", borderRadius: "20px", fontSize: "13px", fontWeight: "700",
  },
  msgBox: {
    padding: "12px 16px", borderRadius: "10px", marginBottom: "20px",
    fontSize: "14px", fontWeight: "600", border: "1px solid",
  },
  form: { display: "flex", flexDirection: "column", gap: "16px" },
  fieldGroup: { display: "flex", flexDirection: "column", gap: "6px" },
  label: { fontSize: "13px", fontWeight: "600", color: "#374151" },
  inputWrap: { position: "relative" },
  inputIcon: { position: "absolute", left: "14px", top: "50%", transform: "translateY(-50%)", fontSize: "16px" },
  input: {
    width: "100%", padding: "12px 14px 12px 42px",
    borderRadius: "10px", border: "1.5px solid #e5e7eb",
    fontSize: "14px", background: "#f9fafb", outline: "none",
    boxSizing: "border-box", fontFamily: "Inter, sans-serif",
  },
  btnSave: {
    padding: "12px 28px", background: "linear-gradient(135deg,#7c3aed,#a855f7)",
    color: "#fff", border: "none", borderRadius: "10px", cursor: "pointer",
    fontWeight: "700", fontSize: "14px", fontFamily: "Inter, sans-serif",
  },
  btnCancel: {
    padding: "12px 28px", background: "#f3f4f6", color: "#6b7280",
    border: "none", borderRadius: "10px", cursor: "pointer",
    fontWeight: "700", fontSize: "14px", fontFamily: "Inter, sans-serif",
  },
  infoGrid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" },
  infoItem: { display: "flex", flexDirection: "column", gap: "4px", padding: "14px", background: "#f9f7ff", borderRadius: "12px" },
  infoLabel: { fontSize: "11px", fontWeight: "600", color: "#9ca3af", textTransform: "uppercase", letterSpacing: "0.5px" },
  infoValue: { fontSize: "15px", fontWeight: "600", color: "#1e1e2e" },

  enrollGrid: { display: "flex", flexDirection: "column", gap: "16px" },
  enrollCard: {
    display: "flex", gap: "16px", padding: "16px",
    background: "#f9f7ff", borderRadius: "14px", border: "1px solid #ede9fe",
  },
  enrollImg: { width: "80px", height: "80px", borderRadius: "12px", objectFit: "cover", flexShrink: 0 },
  enrollInfo: { flex: 1 },
  enrollTitle: { fontSize: "15px", fontWeight: "700", color: "#1e1e2e", marginBottom: "6px" },
  enrollMeta: { display: "flex", justifyContent: "space-between", marginBottom: "10px" },
  enrollInstructor: { fontSize: "12px", color: "#888" },
  enrollPrice: { fontSize: "13px", fontWeight: "700" },
  progressBar: { height: "6px", background: "#ede9fe", borderRadius: "3px", overflow: "hidden", marginBottom: "4px" },
  progressFill: { height: "100%", background: "linear-gradient(90deg,#7c3aed,#a855f7)", borderRadius: "3px" },
  progressLabel: { fontSize: "11px", color: "#888", fontWeight: "500" },
};
