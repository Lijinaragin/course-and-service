import { useEffect, useState } from "react";
import api from "../../api/axios";
import { useAuth } from "../../context/AuthContext";

const empty = { name: "", description: "" };
const roleColors = ["#7c3aed", "#2563eb", "#d97706", "#dc2626", "#059669", "#db2777"];

export default function AdminRoles() {
  const { user } = useAuth();
  const [roles, setRoles] = useState([]);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(empty);
  const [showCreate, setShowCreate] = useState(false);
  const [msg, setMsg] = useState({ text: "", type: "success" });

  const isSuperAdmin = user?.roleId === 1;

  useEffect(() => { fetchRoles(); }, []);

  const fetchRoles = async () => {
    try { const { data } = await api.get("/admin/roles"); setRoles(data); }
    catch { flash("Failed to load roles", "error"); }
  };

  const flash = (text, type = "success") => { setMsg({ text, type }); setTimeout(() => setMsg({ text: "", type: "success" }), 3000); };

  const handleCreate = async (e) => {
    e.preventDefault();
    try { await api.post("/admin/roles", form); setForm(empty); setShowCreate(false); fetchRoles(); flash("Role created!"); }
    catch (err) { flash(err.response?.data?.message || "Error", "error"); }
  };

  const handleUpdate = async (id) => {
    try { await api.put(`/admin/roles/${id}`, form); setEditing(null); fetchRoles(); flash("Role updated!"); }
    catch (err) { flash(err.response?.data?.message || "Error", "error"); }
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this role?")) return;
    try { await api.delete(`/admin/roles/${id}`); fetchRoles(); flash("Role deleted."); }
    catch (err) { flash(err.response?.data?.message || "Error", "error"); }
  };

  if (!isSuperAdmin) return (
    <div style={s.denied}>
      <div style={s.deniedIcon}>🔒</div>
      <h2 style={s.deniedTitle}>Access Restricted</h2>
      <p style={s.deniedSub}>Super Admin access is required to manage roles.</p>
    </div>
  );

  return (
    <div>
      <div style={s.pageHeader}>
        <div>
          <h2 style={s.pageTitle}>Manage Roles</h2>
          <p style={s.pageSub}>{roles.length} roles configured</p>
        </div>
        <button style={{ ...s.btnCreate, background: showCreate ? "#f3f4f6" : "linear-gradient(135deg,#7c3aed,#a855f7)", color: showCreate ? "#6b7280" : "#fff" }}
          onClick={() => { setShowCreate(!showCreate); setForm(empty); }}>
          {showCreate ? "✕ Cancel" : "+ New Role"}
        </button>
      </div>

      {msg.text && (
        <div style={{ ...s.msgBox, background: msg.type === "error" ? "#fef2f2" : "#f0fdf4", color: msg.type === "error" ? "#dc2626" : "#16a34a", borderColor: msg.type === "error" ? "#fecaca" : "#bbf7d0" }}>
          {msg.type === "error" ? "⚠️" : "✅"} {msg.text}
        </div>
      )}

      {showCreate && (
        <div style={s.createCard}>
          <h3 style={s.createTitle}>Create New Role</h3>
          <form onSubmit={handleCreate} style={s.createForm}>
            <div style={s.formRow}>
              <div style={s.fieldGroup}>
                <label style={s.label}>Role Name *</label>
                <input style={s.input} placeholder="e.g. moderator" value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })} required />
              </div>
              <div style={{ ...s.fieldGroup, flex: 2 }}>
                <label style={s.label}>Description</label>
                <input style={s.input} placeholder="What can this role do?" value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })} />
              </div>
            </div>
            <button style={s.btnSubmit} type="submit">Create Role →</button>
          </form>
        </div>
      )}

      <div style={s.grid}>
        {roles.map((role, i) => {
          const color = roleColors[i % roleColors.length];
          return (
            <div key={role.id} style={{ ...s.card, borderTop: `4px solid ${color}` }}>
              {editing === role.id ? (
                <div style={s.editForm}>
                  <input style={s.input} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Role name" />
                  <input style={s.input} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="Description" />
                  <div style={s.editActions}>
                    <button style={s.btnSave} onClick={() => handleUpdate(role.id)}>✓ Save</button>
                    <button style={s.btnCancel} onClick={() => setEditing(null)}>✕ Cancel</button>
                  </div>
                </div>
              ) : (
                <>
                  <div style={s.cardTop}>
                    <div style={{ ...s.roleIcon, background: color + "15", color }}>{role.name[0]?.toUpperCase()}</div>
                    <span style={s.roleId}>#{role.id}</span>
                  </div>
                  <h3 style={{ ...s.roleName, color }}>{role.name}</h3>
                  <p style={s.roleDesc}>{role.description || "No description provided."}</p>
                  <div style={s.roleStats}>
                    <div style={s.roleStat}>
                      <span style={s.roleStatNum}>{role._count?.users ?? 0}</span>
                      <span style={s.roleStatLabel}>Users</span>
                    </div>
                  </div>
                  <div style={s.cardActions}>
                    <button style={s.btnEdit} onClick={() => { setEditing(role.id); setForm({ name: role.name, description: role.description || "" }); }}>✏️ Edit</button>
                    <button style={s.btnDelete} onClick={() => handleDelete(role.id)}>🗑️ Delete</button>
                  </div>
                </>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

const s = {
  denied: { display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", minHeight: "400px", gap: "12px" },
  deniedIcon: { fontSize: "56px" },
  deniedTitle: { fontSize: "22px", fontWeight: "800", color: "#1e1e2e" },
  deniedSub: { fontSize: "14px", color: "#888" },

  pageHeader: { display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "24px" },
  pageTitle: { fontSize: "22px", fontWeight: "800", color: "#1e1e2e" },
  pageSub: { fontSize: "13px", color: "#888", marginTop: "4px" },
  btnCreate: { padding: "11px 22px", border: "none", borderRadius: "12px", cursor: "pointer", fontWeight: "700", fontSize: "14px", fontFamily: "Inter, sans-serif", boxShadow: "0 4px 12px rgba(124,58,237,0.3)" },
  msgBox: { padding: "12px 16px", borderRadius: "10px", marginBottom: "20px", fontSize: "14px", fontWeight: "600", border: "1px solid" },

  createCard: { background: "#fff", borderRadius: "18px", padding: "28px", marginBottom: "28px", boxShadow: "0 4px 24px rgba(0,0,0,0.06)", border: "1px solid rgba(124,58,237,0.1)" },
  createTitle: { fontSize: "16px", fontWeight: "800", color: "#1e1e2e", marginBottom: "20px" },
  createForm: { display: "flex", flexDirection: "column", gap: "16px" },
  formRow: { display: "flex", gap: "16px" },
  fieldGroup: { flex: 1, display: "flex", flexDirection: "column", gap: "6px" },
  label: { fontSize: "12px", fontWeight: "700", color: "#374151", textTransform: "uppercase", letterSpacing: "0.4px" },
  input: { padding: "10px 14px", borderRadius: "10px", border: "1.5px solid #e5e7eb", fontSize: "14px", outline: "none", fontFamily: "Inter, sans-serif", boxSizing: "border-box", width: "100%" },
  btnSubmit: { alignSelf: "flex-start", padding: "12px 28px", background: "linear-gradient(135deg,#7c3aed,#a855f7)", color: "#fff", border: "none", borderRadius: "12px", cursor: "pointer", fontWeight: "700", fontSize: "14px", fontFamily: "Inter, sans-serif" },

  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: "20px" },
  card: { background: "#fff", borderRadius: "16px", padding: "22px", boxShadow: "0 4px 20px rgba(0,0,0,0.06)", border: "1px solid rgba(0,0,0,0.05)" },
  cardTop: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "14px" },
  roleIcon: { width: "44px", height: "44px", borderRadius: "12px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "20px", fontWeight: "800" },
  roleId: { fontSize: "11px", color: "#aaa", fontWeight: "600" },
  roleName: { fontSize: "16px", fontWeight: "800", marginBottom: "6px" },
  roleDesc: { fontSize: "13px", color: "#888", lineHeight: "1.5", marginBottom: "14px" },
  roleStats: { display: "flex", gap: "16px", marginBottom: "16px", padding: "12px", background: "#f9f7ff", borderRadius: "10px" },
  roleStat: { display: "flex", flexDirection: "column", gap: "2px" },
  roleStatNum: { fontSize: "20px", fontWeight: "800", color: "#1e1e2e" },
  roleStatLabel: { fontSize: "11px", color: "#888", fontWeight: "500" },
  cardActions: { display: "flex", gap: "8px" },
  btnEdit: { flex: 1, background: "#eff6ff", color: "#2563eb", border: "1.5px solid #bfdbfe", padding: "8px", borderRadius: "8px", cursor: "pointer", fontSize: "12px", fontWeight: "700", fontFamily: "Inter, sans-serif" },
  btnDelete: { flex: 1, background: "#fef2f2", color: "#dc2626", border: "1.5px solid #fecaca", padding: "8px", borderRadius: "8px", cursor: "pointer", fontSize: "12px", fontWeight: "700", fontFamily: "Inter, sans-serif" },
  editForm: { display: "flex", flexDirection: "column", gap: "8px" },
  editActions: { display: "flex", gap: "8px" },
  btnSave: { flex: 1, background: "#f0fdf4", color: "#16a34a", border: "1.5px solid #bbf7d0", padding: "8px", borderRadius: "8px", cursor: "pointer", fontSize: "12px", fontWeight: "700", fontFamily: "Inter, sans-serif" },
  btnCancel: { flex: 1, background: "#f3f4f6", color: "#6b7280", border: "1.5px solid #e5e7eb", padding: "8px", borderRadius: "8px", cursor: "pointer", fontSize: "12px", fontWeight: "700", fontFamily: "Inter, sans-serif" },
};
