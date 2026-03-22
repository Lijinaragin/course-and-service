import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";

const BG = "https://images.unsplash.com/photo-1513258496099-48168024aec0?w=900&q=80";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(""); setLoading(true);
    try {
      const { data } = await api.post("/auth/login", form);
      login(data.token, data.user);
      navigate(data.user.roleId === 1 ? "/admin" : "/courses");
    } catch (err) {
      setError(err.response?.data?.message || err.response?.data?.error || "Login failed");
    } finally { setLoading(false); }
  };

  return (
    <div style={s.wrapper}>
      {/* Left panel */}
      <div style={{ ...s.panel, backgroundImage: `url('${BG}')` }}>
        <div style={s.panelOverlay}>
          <Link to="/" style={s.panelBrand}>🎓 CourseApp</Link>
          <div style={s.panelContent}>
            <h2 style={s.panelTitle}>Welcome Back!</h2>
            <p style={s.panelSub}>Continue your learning journey and unlock new skills today.</p>
            <div style={s.panelStats}>
              {[["500+", "Courses"], ["10k+", "Students"], ["4.9★", "Rating"]].map(([n, l]) => (
                <div key={l} style={s.pStat}>
                  <strong style={s.pStatNum}>{n}</strong>
                  <span style={s.pStatLabel}>{l}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Right form */}
      <div style={s.formSide}>
        <div style={s.formBox}>
          <div style={s.formHeader}>
            <div style={s.formIcon}>🔐</div>
            <h2 style={s.formTitle}>Sign In</h2>
            <p style={s.formSub}>Enter your credentials to access your account</p>
          </div>

          {error && (
            <div style={s.errorBox}>
              <span>⚠️</span> {error}
            </div>
          )}

          <form onSubmit={handleSubmit} style={s.form}>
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
                <input style={s.input} type="password" placeholder="Enter your password"
                  value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required />
              </div>
            </div>
            <button style={{ ...s.btn, opacity: loading ? 0.7 : 1 }} type="submit" disabled={loading}>
              {loading ? (
                <span>Signing in...</span>
              ) : (
                <span>Sign In →</span>
              )}
            </button>
          </form>

          <div style={s.divider}><span style={s.dividerText}>or</span></div>

          <p style={s.switchText}>
            Don't have an account?{" "}
            <Link to="/register" style={s.switchLink}>Create one free</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

const s = {
  wrapper: { display: "flex", minHeight: "100vh" },
  panel: {
    flex: 1, backgroundSize: "cover", backgroundPosition: "center",
    display: "none",
    "@media(min-width:768px)": { display: "flex" },
  },
  panelOverlay: {
    flex: 1, background: "linear-gradient(135deg,rgba(10,6,30,0.9),rgba(76,29,149,0.85))",
    display: "flex", flexDirection: "column", padding: "40px",
    justifyContent: "space-between",
  },
  panelBrand: { color: "#a78bfa", fontWeight: "800", fontSize: "22px", textDecoration: "none" },
  panelContent: { color: "#fff" },
  panelTitle: { fontSize: "40px", fontWeight: "800", marginBottom: "16px", letterSpacing: "-1px" },
  panelSub: { fontSize: "16px", color: "rgba(255,255,255,0.7)", lineHeight: "1.7", marginBottom: "36px" },
  panelStats: { display: "flex", gap: "32px" },
  pStat: { display: "flex", flexDirection: "column", gap: "4px" },
  pStatNum: { fontSize: "24px", fontWeight: "800", color: "#fff" },
  pStatLabel: { fontSize: "12px", color: "rgba(255,255,255,0.55)", fontWeight: "500" },

  formSide: {
    flex: 1, display: "flex", alignItems: "center", justifyContent: "center",
    padding: "40px 24px", background: "#f8f7ff",
  },
  formBox: { width: "100%", maxWidth: "420px" },
  formHeader: { textAlign: "center", marginBottom: "32px" },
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

  form: { display: "flex", flexDirection: "column", gap: "18px" },
  fieldGroup: { display: "flex", flexDirection: "column", gap: "6px" },
  label: { fontSize: "13px", fontWeight: "600", color: "#374151" },
  inputWrap: { position: "relative" },
  inputIcon: { position: "absolute", left: "14px", top: "50%", transform: "translateY(-50%)", fontSize: "16px" },
  input: {
    width: "100%", padding: "12px 14px 12px 42px",
    borderRadius: "10px", border: "1.5px solid #e5e7eb",
    fontSize: "14px", background: "#fff", outline: "none",
    transition: "border-color 0.2s", boxSizing: "border-box",
    fontFamily: "Inter, sans-serif",
  },
  btn: {
    width: "100%", padding: "14px",
    background: "linear-gradient(135deg,#7c3aed,#a855f7)", color: "#fff",
    border: "none", borderRadius: "12px", fontWeight: "700", cursor: "pointer",
    fontSize: "15px", boxShadow: "0 8px 24px rgba(124,58,237,0.4)",
    marginTop: "4px", fontFamily: "Inter, sans-serif",
  },
  divider: {
    display: "flex", alignItems: "center", margin: "24px 0",
    gap: "12px",
    "::before": { content: '""', flex: 1, height: "1px", background: "#e5e7eb" },
    "::after": { content: '""', flex: 1, height: "1px", background: "#e5e7eb" },
  },
  dividerText: { fontSize: "13px", color: "#9ca3af", padding: "0 8px" },
  switchText: { textAlign: "center", fontSize: "14px", color: "#6b7280" },
  switchLink: { color: "#7c3aed", fontWeight: "700" },
};
