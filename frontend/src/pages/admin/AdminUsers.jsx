import { useEffect, useState } from "react";
import api from "../../api/axios";

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [roles, setRoles] = useState([]);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ name: "", email: "", roleId: "" });
  const [msg, setMsg] = useState({ text: "", type: "success" });
  const [search, setSearch] = useState("");

  useEffect(() => { fetchUsers(); fetchRoles(); }, []);

  const fetchUsers = async () => { const { data } = await api.get("/admin/users"); setUsers(data); };
  const fetchRoles = async () => { try { const { data } = await api.get("/admin/roles"); setRoles(data); } catch {} };

  const flash = (text, type = "success") => { setMsg({ text, type }); setTimeout(() => setMsg({ text: "", type: "success" }), 3000); };

  const startEdit = (user) => { setEditing(user.id); setForm({ name: user.name, email: user.email, roleId: user.role?.id || "" }); };

  const handleUpdate = async (id) => {
    try { await api.put(`/admin/users/${id}`, { ...form, roleId: Number(form.roleId) }); setEditing(null); flash("User updated!"); fetchUsers(); }
    catch (err) { flash(err.response?.data?.message || "Error", "error"); }
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this user?")) return;
    try { await api.delete(`/admin/users/${id}`); flash("User deleted!"); fetchUsers(); }
    catch (err) { flash(err.response?.data?.message || "Error", "error"); }
  };

  const roleColors = { super_admin: "#dc2626", admin: "#d97706", instructor: "#2563eb", student: "#7c3aed" };

  const filtered = users.filter((u) =>
    u.name.toLowerCase().includes(search.toLowerCase()) ||
    u.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <div style={s.pageHeader}>
        <div>
          <h2 style={s.pageTitle}>Manage Users</h2>
          <p style={s.pageSub}>{users.length} total users</p>
        </div>
        <div style={s.searchWrap}>
          <span style={s.searchIcon}>🔍</span>
          <input style={s.searchInput} placeholder="Search users..." value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
      </div>

      {msg.text && (
        <div style={{ ...s.msgBox, background: msg.type === "error" ? "#fef2f2" : "#f0fdf4", color: msg.type === "error" ? "#dc2626" : "#16a34a", borderColor: msg.type === "error" ? "#fecaca" : "#bbf7d0" }}>
          {msg.type === "error" ? "⚠️" : "✅"} {msg.text}
        </div>
      )}

      <div style={s.tableWrap}>
        <table style={s.table}>
          <thead>
            <tr style={s.thead}>
              <th style={s.th}>User</th>
              <th style={s.th}>Email</th>
              <th style={s.th}>Role</th>
              <th style={{ ...s.th, textAlign: "right" }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((user) => {
              const roleColor = roleColors[user.role?.name] || "#7c3aed";
              const initials = user.name?.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2);
              return (
                <tr key={user.id} style={s.tr}>
                  <td style={s.td}>
                    {editing === user.id ? (
                      <input style={s.input} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                    ) : (
                      <div style={s.userCell}>
                        <div style={{ ...s.userAvatar, background: roleColor + "22", color: roleColor }}>{initials}</div>
                        <div>
                          <p style={s.userName}>{user.name}</p>
                          <p style={s.userId}>ID: {user.id}</p>
                        </div>
                      </div>
                    )}
                  </td>
                  <td style={s.td}>
                    {editing === user.id
                      ? <input style={s.input} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
                      : <span style={s.emailText}>{user.email}</span>}
                  </td>
                  <td style={s.td}>
                    {editing === user.id ? (
                      <select style={s.input} value={form.roleId} onChange={(e) => setForm({ ...form, roleId: e.target.value })}>
                        {roles.map((r) => <option key={r.id} value={r.id}>{r.name}</option>)}
                      </select>
                    ) : (
                      <span style={{ ...s.roleBadge, background: roleColor + "15", color: roleColor, borderColor: roleColor + "33" }}>
                        {user.role?.name || "—"}
                      </span>
                    )}
                  </td>
                  <td style={{ ...s.td, textAlign: "right" }}>
                    {editing === user.id ? (
                      <div style={s.actionBtns}>
                        <button style={s.btnSave} onClick={() => handleUpdate(user.id)}>✓ Save</button>
                        <button style={s.btnCancel} onClick={() => setEditing(null)}>✕</button>
                      </div>
                    ) : (
                      <div style={s.actionBtns}>
                        <button style={s.btnEdit} onClick={() => startEdit(user)}>✏️ Edit</button>
                        <button style={s.btnDelete} onClick={() => handleDelete(user.id)}>🗑️</button>
                      </div>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <div style={s.empty}>No users found</div>
        )}
      </div>
    </div>
  );
}

const s = {
  pageHeader: { display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "24px", flexWrap: "wrap", gap: "16px" },
  pageTitle: { fontSize: "22px", fontWeight: "800", color: "#1e1e2e" },
  pageSub: { fontSize: "13px", color: "#888", marginTop: "4px" },
  searchWrap: { position: "relative" },
  searchIcon: { position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)", fontSize: "15px" },
  searchInput: {
    padding: "10px 14px 10px 36px", borderRadius: "10px", border: "1.5px solid #e5e7eb",
    fontSize: "14px", background: "#fff", outline: "none", width: "240px",
    fontFamily: "Inter, sans-serif",
  },
  msgBox: { padding: "12px 16px", borderRadius: "10px", marginBottom: "20px", fontSize: "14px", fontWeight: "600", border: "1px solid" },
  tableWrap: { background: "#fff", borderRadius: "18px", overflow: "hidden", boxShadow: "0 4px 24px rgba(0,0,0,0.06)", border: "1px solid rgba(0,0,0,0.05)" },
  table: { width: "100%", borderCollapse: "collapse" },
  thead: { background: "linear-gradient(135deg,#1e1e2e,#2d1b69)" },
  th: { padding: "14px 20px", color: "rgba(255,255,255,0.8)", textAlign: "left", fontSize: "12px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "0.5px" },
  tr: { borderBottom: "1px solid #f3f4f6", transition: "background 0.15s" },
  td: { padding: "14px 20px", fontSize: "14px", color: "#374151" },
  userCell: { display: "flex", alignItems: "center", gap: "12px" },
  userAvatar: { width: "36px", height: "36px", borderRadius: "10px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "13px", fontWeight: "700", flexShrink: 0 },
  userName: { fontSize: "14px", fontWeight: "600", color: "#1e1e2e" },
  userId: { fontSize: "11px", color: "#aaa" },
  emailText: { fontSize: "13px", color: "#6b7280" },
  roleBadge: { display: "inline-block", padding: "4px 12px", borderRadius: "20px", fontSize: "12px", fontWeight: "700", border: "1px solid" },
  input: { padding: "8px 12px", borderRadius: "8px", border: "1.5px solid #e5e7eb", fontSize: "13px", width: "100%", boxSizing: "border-box", fontFamily: "Inter, sans-serif", outline: "none" },
  actionBtns: { display: "flex", gap: "8px", justifyContent: "flex-end" },
  btnEdit: { background: "#eff6ff", color: "#2563eb", border: "1.5px solid #bfdbfe", padding: "7px 14px", borderRadius: "8px", cursor: "pointer", fontSize: "12px", fontWeight: "700", fontFamily: "Inter, sans-serif" },
  btnDelete: { background: "#fef2f2", color: "#dc2626", border: "1.5px solid #fecaca", padding: "7px 12px", borderRadius: "8px", cursor: "pointer", fontSize: "14px", fontFamily: "Inter, sans-serif" },
  btnSave: { background: "#f0fdf4", color: "#16a34a", border: "1.5px solid #bbf7d0", padding: "7px 14px", borderRadius: "8px", cursor: "pointer", fontSize: "12px", fontWeight: "700", fontFamily: "Inter, sans-serif" },
  btnCancel: { background: "#f3f4f6", color: "#6b7280", border: "1.5px solid #e5e7eb", padding: "7px 12px", borderRadius: "8px", cursor: "pointer", fontSize: "14px", fontFamily: "Inter, sans-serif" },
  empty: { textAlign: "center", padding: "40px", color: "#888", fontSize: "14px" },
};
