import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const handleLogout = () => { logout(); navigate("/login"); };

  const isActive = (path) => pathname === path;

  return (
    <nav style={s.nav}>
      <Link to="/" style={s.brand}>
        <div style={s.logoIcon}>🎓</div>
        <span style={s.brandText}>CourseApp</span>
      </Link>

      <div style={s.links}>
        <Link to="/courses" style={{ ...s.link, ...(isActive("/courses") ? s.linkActive : {}) }}>
          Courses
        </Link>
        {user ? (
          <>
            <Link to="/profile" style={{ ...s.link, ...(isActive("/profile") ? s.linkActive : {}) }}>
              Profile
            </Link>
            {(user.roleName === "super_admin" || user.roleName === "admin") && (
              <Link to="/admin" style={{ ...s.link, ...(pathname.startsWith("/admin") ? s.linkActive : {}) }}>
                Admin
              </Link>
            )}
            <div style={s.userChip}>
              <div style={s.avatar}>{user.name?.[0]?.toUpperCase()}</div>
              <span style={s.userName}>{user.name}</span>
            </div>
            <button onClick={handleLogout} style={s.btnLogout}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login" style={{ ...s.link, ...(isActive("/login") ? s.linkActive : {}) }}>Login</Link>
            <Link to="/register" style={s.btnRegister}>Get Started</Link>
          </>
        )}
      </div>
    </nav>
  );
}

const s = {
  nav: {
    display: "flex", justifyContent: "space-between", alignItems: "center",
    padding: "0 80px", height: "68px",
    background: "rgba(10,6,30,0.92)", backdropFilter: "blur(20px)",
    borderBottom: "1px solid rgba(124,58,237,0.2)",
    position: "sticky", top: 0, zIndex: 1000,
    boxShadow: "0 4px 30px rgba(0,0,0,0.3)",
  },
  brand: { display: "flex", alignItems: "center", gap: "10px", textDecoration: "none" },
  logoIcon: {
    width: "36px", height: "36px", background: "linear-gradient(135deg,#7c3aed,#a855f7)",
    borderRadius: "10px", display: "flex", alignItems: "center", justifyContent: "center",
    fontSize: "18px", boxShadow: "0 4px 12px rgba(124,58,237,0.4)",
  },
  brandText: { color: "#fff", fontWeight: "800", fontSize: "20px", letterSpacing: "-0.5px" },
  links: { display: "flex", gap: "4px", alignItems: "center" },
  link: {
    color: "rgba(255,255,255,0.65)", textDecoration: "none", fontSize: "14px",
    padding: "8px 14px", borderRadius: "8px", fontWeight: "500",
    transition: "all 0.2s",
  },
  linkActive: { color: "#a78bfa", background: "rgba(124,58,237,0.15)" },
  userChip: {
    display: "flex", alignItems: "center", gap: "8px",
    background: "rgba(124,58,237,0.15)", border: "1px solid rgba(124,58,237,0.3)",
    borderRadius: "24px", padding: "5px 14px 5px 6px", marginLeft: "8px",
  },
  avatar: {
    width: "26px", height: "26px", background: "linear-gradient(135deg,#7c3aed,#a855f7)",
    borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center",
    color: "#fff", fontSize: "12px", fontWeight: "700",
  },
  userName: { color: "#c4b5fd", fontSize: "13px", fontWeight: "600" },
  btnLogout: {
    background: "transparent", color: "rgba(255,255,255,0.55)",
    border: "1px solid rgba(255,255,255,0.12)", padding: "7px 16px",
    borderRadius: "8px", cursor: "pointer", fontSize: "13px", fontWeight: "500",
    marginLeft: "4px", transition: "all 0.2s",
  },
  btnRegister: {
    background: "linear-gradient(135deg,#7c3aed,#a855f7)", color: "#fff",
    textDecoration: "none", padding: "9px 22px", borderRadius: "10px",
    fontSize: "14px", fontWeight: "700", marginLeft: "8px",
    boxShadow: "0 4px 16px rgba(124,58,237,0.45)",
  },
};
