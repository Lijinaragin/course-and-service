import { useEffect, useState } from "react";
import api from "../../api/axios";

const IMGS = [
  "https://images.unsplash.com/photo-1547658719-da2b51169166?w=300&q=80",
  "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=300&q=80",
  "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=300&q=80",
  "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=300&q=80",
  "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=300&q=80",
];

const empty = { title: "", description: "", price: "", instructor: "" };

export default function AdminCourses() {
  const [courses, setCourses] = useState([]);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(empty);
  const [showCreate, setShowCreate] = useState(false);
  const [msg, setMsg] = useState({ text: "", type: "success" });

  useEffect(() => { fetchCourses(); }, []);

  const fetchCourses = async () => { const { data } = await api.get("/admin/courses"); setCourses(data); };
  const flash = (text, type = "success") => { setMsg({ text, type }); setTimeout(() => setMsg({ text: "", type: "success" }), 3000); };

  const handleCreate = async (e) => {
    e.preventDefault();
    try { await api.post("/admin/courses", { ...form, price: Number(form.price) || 0 }); setForm(empty); setShowCreate(false); fetchCourses(); flash("Course created! 🎉"); }
    catch (err) { flash(err.response?.data?.message || "Error", "error"); }
  };

  const startEdit = (c) => { setEditing(c.id); setForm({ title: c.title, description: c.description || "", price: c.price, instructor: c.instructor || "" }); };

  const handleUpdate = async (id) => {
    try { await api.put(`/admin/courses/${id}`, { ...form, price: Number(form.price) || 0 }); setEditing(null); fetchCourses(); flash("Course updated!"); }
    catch (err) { flash(err.response?.data?.message || "Error", "error"); }
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this course?")) return;
    await api.delete(`/admin/courses/${id}`); fetchCourses(); flash("Course deleted.");
  };

  return (
    <div>
      <div style={s.pageHeader}>
        <div>
          <h2 style={s.pageTitle}>Manage Courses</h2>
          <p style={s.pageSub}>{courses.length} total courses</p>
        </div>
        <button style={{ ...s.btnCreate, background: showCreate ? "#f3f4f6" : "linear-gradient(135deg,#7c3aed,#a855f7)", color: showCreate ? "#6b7280" : "#fff" }}
          onClick={() => { setShowCreate(!showCreate); setForm(empty); }}>
          {showCreate ? "✕ Cancel" : "+ New Course"}
        </button>
      </div>

      {msg.text && (
        <div style={{ ...s.msgBox, background: msg.type === "error" ? "#fef2f2" : "#f0fdf4", color: msg.type === "error" ? "#dc2626" : "#16a34a", borderColor: msg.type === "error" ? "#fecaca" : "#bbf7d0" }}>
          {msg.type === "error" ? "⚠️" : "✅"} {msg.text}
        </div>
      )}

      {showCreate && (
        <div style={s.createCard}>
          <h3 style={s.createTitle}>Create New Course</h3>
          <form onSubmit={handleCreate} style={s.createForm}>
            <div style={s.formRow}>
              <div style={s.fieldGroup}>
                <label style={s.label}>Course Title *</label>
                <input style={s.input} placeholder="e.g. React for Beginners" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
              </div>
              <div style={s.fieldGroup}>
                <label style={s.label}>Instructor</label>
                <input style={s.input} placeholder="Instructor name" value={form.instructor} onChange={(e) => setForm({ ...form, instructor: e.target.value })} />
              </div>
            </div>
            <div style={s.formRow}>
              <div style={{ ...s.fieldGroup, flex: 2 }}>
                <label style={s.label}>Description</label>
                <input style={s.input} placeholder="Short description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
              </div>
              <div style={s.fieldGroup}>
                <label style={s.label}>Price (₹)</label>
                <input style={s.input} type="number" placeholder="0 = Free" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} />
              </div>
            </div>
            <button style={s.btnSubmit} type="submit">Create Course →</button>
          </form>
        </div>
      )}

      <div style={s.grid}>
        {courses.map((course, i) => (
          <div key={course.id} style={s.card}>
            <div style={s.cardImgWrap}>
              <img src={IMGS[i % IMGS.length]} alt={course.title} style={s.cardImg} />
              <div style={s.cardImgOverlay} />
              <span style={s.idBadge}>#{course.id}</span>
              {course.price === 0 && <span style={s.freeBadge}>FREE</span>}
            </div>
            <div style={s.cardBody}>
              {editing === course.id ? (
                <div style={s.editForm}>
                  <input style={s.input} value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="Title" />
                  <input style={s.input} value={form.instructor} onChange={(e) => setForm({ ...form, instructor: e.target.value })} placeholder="Instructor" />
                  <input style={s.input} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="Description" />
                  <input style={s.input} type="number" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} placeholder="Price" />
                  <div style={s.editActions}>
                    <button style={s.btnSave} onClick={() => handleUpdate(course.id)}>✓ Save</button>
                    <button style={s.btnCancel} onClick={() => setEditing(null)}>✕ Cancel</button>
                  </div>
                </div>
              ) : (
                <>
                  <h3 style={s.cardTitle}>{course.title}</h3>
                  <p style={s.cardDesc}>{course.description || "No description"}</p>
                  <div style={s.cardMeta}>
                    <span style={s.instructor}>👨🏫 {course.instructor || "Unknown"}</span>
                    <span style={{ ...s.price, color: course.price === 0 ? "#059669" : "#7c3aed" }}>
                      {course.price === 0 ? "Free" : `₹${course.price}`}
                    </span>
                  </div>
                  <div style={s.cardActions}>
                    <button style={s.btnEdit} onClick={() => startEdit(course)}>✏️ Edit</button>
                    <button style={s.btnDelete} onClick={() => handleDelete(course.id)}>🗑️ Delete</button>
                  </div>
                </>
              )}
            </div>
          </div>
        ))}
      </div>

      {courses.length === 0 && (
        <div style={s.empty}>
          <div style={{ fontSize: "48px", marginBottom: "12px" }}>📚</div>
          <p style={{ color: "#888", fontSize: "15px" }}>No courses yet. Create your first one!</p>
        </div>
      )}
    </div>
  );
}

const s = {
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

  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "24px" },
  card: { background: "#fff", borderRadius: "18px", overflow: "hidden", boxShadow: "0 4px 20px rgba(0,0,0,0.06)", border: "1px solid rgba(0,0,0,0.05)" },
  cardImgWrap: { position: "relative", height: "150px", overflow: "hidden" },
  cardImg: { width: "100%", height: "100%", objectFit: "cover" },
  cardImgOverlay: { position: "absolute", inset: 0, background: "linear-gradient(to bottom, transparent 40%, rgba(0,0,0,0.4))" },
  idBadge: { position: "absolute", top: "10px", left: "10px", background: "rgba(0,0,0,0.5)", color: "#fff", padding: "3px 8px", borderRadius: "6px", fontSize: "11px", fontWeight: "700" },
  freeBadge: { position: "absolute", top: "10px", right: "10px", background: "linear-gradient(135deg,#059669,#10b981)", color: "#fff", padding: "3px 8px", borderRadius: "6px", fontSize: "11px", fontWeight: "800" },
  cardBody: { padding: "18px" },
  cardTitle: { fontSize: "15px", fontWeight: "700", color: "#1e1e2e", marginBottom: "6px" },
  cardDesc: { fontSize: "12px", color: "#888", marginBottom: "12px", lineHeight: "1.5", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" },
  cardMeta: { display: "flex", justifyContent: "space-between", marginBottom: "14px" },
  instructor: { fontSize: "12px", color: "#666" },
  price: { fontSize: "14px", fontWeight: "800" },
  cardActions: { display: "flex", gap: "8px" },
  btnEdit: { flex: 1, background: "#eff6ff", color: "#2563eb", border: "1.5px solid #bfdbfe", padding: "8px", borderRadius: "8px", cursor: "pointer", fontSize: "12px", fontWeight: "700", fontFamily: "Inter, sans-serif" },
  btnDelete: { flex: 1, background: "#fef2f2", color: "#dc2626", border: "1.5px solid #fecaca", padding: "8px", borderRadius: "8px", cursor: "pointer", fontSize: "12px", fontWeight: "700", fontFamily: "Inter, sans-serif" },
  editForm: { display: "flex", flexDirection: "column", gap: "8px" },
  editActions: { display: "flex", gap: "8px", marginTop: "4px" },
  btnSave: { flex: 1, background: "#f0fdf4", color: "#16a34a", border: "1.5px solid #bbf7d0", padding: "8px", borderRadius: "8px", cursor: "pointer", fontSize: "12px", fontWeight: "700", fontFamily: "Inter, sans-serif" },
  btnCancel: { flex: 1, background: "#f3f4f6", color: "#6b7280", border: "1.5px solid #e5e7eb", padding: "8px", borderRadius: "8px", cursor: "pointer", fontSize: "12px", fontWeight: "700", fontFamily: "Inter, sans-serif" },
  empty: { textAlign: "center", padding: "60px", background: "#fff", borderRadius: "18px" },
};
