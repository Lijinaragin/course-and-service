import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../api/axios";

const BG = "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=900&q=80";

export default function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(""); setLoading(true);
    try {
      await api.post("/auth/register", form);
      navigate("/login");
    } catch (err) {
      setError(err.response?.data?.message || err.response?.data?.error || "Registration failed");
    } finally { setLoading(false); }
  };

  return (
    <div style={s.wrapper}>
      {/* Left form */}
      <div style={s.formSide}>
        <div style={s.formBox}>
          <div style={s.formHeader}>
            <div style={s.formIcon}>✨</div>
            <h2 style={s.formTitle}>Create Account</h2>
            <p style={s.formSub}>Join thousands of learners and start your journey</p>
          </div>

          {error && (
            <div style={s.errorBox}>
              <span>⚠️</span> {error}
            </div>
          )}

          <form onSubmit={handleSubmit} style={s.form}>
            <div style={s.fieldGroup}>
              <label style={s.label}>Full Name</label>
              <div style={s.inputWrap}>
                <span style={s.inputIcon}>👤</span>
                <input style={s.input} type="text" placeholder="John Doe"
                  value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
              </div>
            </div>
            <div style={s.fieldGroup}>
              <label style={s.label}>Email Address</label>
              <div style={s.inputWrap}>
                <span style={s.inputIcon}>✉️</span>
                <input style={s.input} type="email" placeholder="you@example.com"
                  value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
              </div>
            </div>
            <div style={s.fieldGroup}>
              <label style={s.label}>Password</label>
              <div style={s.inputWrap}>
                <span style={s.inputIcon}>🔒</span>
                <input style={s.input} type="password" placeholder="Min. 6 characters"
                  value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required />
              </div>
            </div>

            <div style={s.perks}>
              {["Free access to 100+ courses", "Certificate on completion", "Learn at your own pace"].map((p) => (
                <div key={p} style={s.perk}>✅ <span>{p}</span></div>
              ))}
            </div>

            <button style={{ ...s.btn, opacity: loading ? 0.7 : 1 }} type="submit" disabled={loading}>
              {loading ? "Creating Account..." : "Create Free Account →"}
            </button>
          </form>

          <p style={s.switchText}>
            Already have an account?{" "}
            <Link to="/login" style={s.switchLink}>Sign in</Link>
          </p>
        </div>
      </div>

      {/* Right panel */}
      <div style={{ ...s.panel, backgroundImage: `url('${BG}')` }}>
        <div style={s.panelOverlay}>
          <Link to="/" style={s.panelBrand}>🎓 CourseApp</Link>
          <div style={s.panelContent}>
            <h2 style={s.panelTitle}>Start Learning Today</h2>
            <p style={s.panelSub}>Access world-class education from the comfort of your home.</p>
            <div style={s.testimonial}>
              <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=60&q=80" alt="user" style={s.tAvatar} />
              <div>
                <p style={s.tText}>"CourseApp changed my career completely. I landed my dream job!"</p>
                <p style={s.tName}>— Sarah K., Web Developer</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const s = {
  wrapper: { display: "flex", minHeight: "100vh" },
  formSide: {
    flex: 1, display: "flex", alignItems: "center", justifyContent: "center",
    padding: "40px 24px", background: "#f8f7ff",
  },
  formBox: { width: "100%", maxWidth: "420px" },
  formHeader: { textAlign: "center", marginBottom: "28px" },
  formIcon: {
    width: "60px", height: "60px", background: "linear-gradient(135deg,#7c3aed,#a855f7)",
    borderRadius: "18px", display: "flex", alignItems: "center", justifyContent: "center",
    fontSize: "26px", margin: "0 auto 16px", boxShadow: "0 8px 24px rgba(124,58,237,0.35)",
  },
  formTitle: { fontSize: "28px", fontWeight: "800", color: "#1e1e2e", marginBottom: "8px" },
  formSub: { fontSize: "14px", color: "#888" },
  errorBox: {
    background: "#fef2f2", border: "1px solid #fecaca", color: "#dc2626",
    padding: "12px 16px", borderRadius: "10px", fontSize: "14px",
    marginBottom: "20px", display: "flex", alignItems: "center", gap: "8px",
  },
  form: { display: "flex", flexDirection: "column", gap: "16px" },
  fieldGroup: { display: "flex", flexDirection: "column", gap: "6px" },
  label: { fontSize: "13px", fontWeight: "600", color: "#374151" },
  inputWrap: { position: "relative" },
  inputIcon: { position: "absolute", left: "14px", top: "50%", transform: "translateY(-50%)", fontSize: "16px" },
  input: {
    width: "100%", padding: "12px 14px 12px 42px",
    borderRadius: "10px", border: "1.5px solid #e5e7eb",
    fontSize: "14px", background: "#fff", outline: "none",
    boxSizing: "border-box", fontFamily: "Inter, sans-serif",
  },
  perks: { display: "flex", flexDirection: "column", gap: "6px", padding: "4px 0" },
  perk: { display: "flex", alignItems: "center", gap: "8px", fontSize: "13px", color: "#374151" },
  btn: {
    width: "100%", padding: "14px",
    background: "linear-gradient(135deg,#7c3aed,#a855f7)", color: "#fff",
    border: "none", borderRadius: "12px", fontWeight: "700", cursor: "pointer",
    fontSize: "15px", boxShadow: "0 8px 24px rgba(124,58,237,0.4)",
    fontFamily: "Inter, sans-serif",
  },
  switchText: { textAlign: "center", fontSize: "14px", color: "#6b7280", marginTop: "20px" },
  switchLink: { color: "#7c3aed", fontWeight: "700" },

  panel: {
    flex: 1, backgroundSize: "cover", backgroundPosition: "center",
    display: "flex",
  },
  panelOverlay: {
    flex: 1, background: "linear-gradient(135deg,rgba(76,29,149,0.88),rgba(10,6,30,0.92))",
    display: "flex", flexDirection: "column", padding: "40px",
    justifyContent: "space-between",
  },
  panelBrand: { color: "#a78bfa", fontWeight: "800", fontSize: "22px", textDecoration: "none" },
  panelContent: { color: "#fff" },
  panelTitle: { fontSize: "40px", fontWeight: "800", marginBottom: "16px", letterSpacing: "-1px" },
  panelSub: { fontSize: "16px", color: "rgba(255,255,255,0.7)", lineHeight: "1.7", marginBottom: "36px" },
  testimonial: {
    display: "flex", gap: "16px", alignItems: "flex-start",
    background: "rgba(255,255,255,0.1)", backdropFilter: "blur(10px)",
    border: "1px solid rgba(255,255,255,0.15)", borderRadius: "16px", padding: "20px",
  },
  tAvatar: { width: "48px", height: "48px", borderRadius: "50%", objectFit: "cover", flexShrink: 0 },
  tText: { fontSize: "14px", color: "rgba(255,255,255,0.9)", lineHeight: "1.6", marginBottom: "8px" },
  tName: { fontSize: "12px", color: "#a78bfa", fontWeight: "600" },
};
