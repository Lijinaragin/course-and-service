import { useState } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";

export default function Payment() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const course = state?.course;

  const [method, setMethod] = useState("card");
  const [card, setCard] = useState({ name: "", number: "", expiry: "", cvv: "" });
  const [upi, setUpi] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errors, setErrors] = useState({});

  if (!course) return (
    <div style={s.notFound}>
      <div style={{ fontSize: "56px" }}>😕</div>
      <h2 style={s.nfTitle}>No course selected</h2>
      <Link to="/courses" style={s.nfBtn}>Browse Courses</Link>
    </div>
  );

  const gst = Math.round(course.price * 0.18);
  const total = course.price + gst;

  const formatCard = (val) => val.replace(/\D/g, "").slice(0, 16).replace(/(.{4})/g, "$1 ").trim();
  const formatExpiry = (val) => {
    const v = val.replace(/\D/g, "").slice(0, 4);
    return v.length >= 3 ? v.slice(0, 2) + "/" + v.slice(2) : v;
  };

  const validate = () => {
    const e = {};
    if (method === "card") {
      if (!card.name.trim()) e.name = "Name is required";
      if (card.number.replace(/\s/g, "").length < 16) e.number = "Enter valid 16-digit card number";
      if (card.expiry.length < 5) e.expiry = "Enter valid expiry (MM/YY)";
      if (card.cvv.length < 3) e.cvv = "Enter valid CVV";
    } else {
      if (!upi.includes("@")) e.upi = "Enter valid UPI ID (e.g. name@upi)";
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handlePay = (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    setTimeout(() => { setLoading(false); setSuccess(true); }, 2000);
  };

  if (success) return (
    <div style={s.successWrap}>
      <div style={s.successCard}>
        <div style={s.successIcon}>🎉</div>
        <h2 style={s.successTitle}>Payment Successful!</h2>
        <p style={s.successSub}>You are now enrolled in</p>
        <div style={s.successCourse}>
          <img src={course.img} alt={course.title} style={s.successImg} />
          <div>
            <p style={s.successCourseName}>{course.title}</p>
            <p style={s.successInstructor}>👨🏫 {course.instructor}</p>
          </div>
        </div>
        <div style={s.successAmount}>Amount Paid: <strong>₹{total}</strong></div>
        <div style={s.successBtns}>
          <Link to="/profile" style={s.btnPrimary}>Go to My Courses</Link>
          <Link to="/courses" style={s.btnOutline}>Browse More</Link>
        </div>
      </div>
    </div>
  );

  return (
    <div style={s.page}>
      <div style={s.container}>
        {/* Left — Payment Form */}
        <div style={s.formSide}>
          <div style={s.formHeader}>
            <Link to="/courses" style={s.backBtn}>← Back to Courses</Link>
            <h1 style={s.formTitle}>Complete Payment</h1>
            <p style={s.formSub}>Secure checkout powered by CourseApp</p>
          </div>

          {/* Method Toggle */}
          <div style={s.methodRow}>
            {["card", "upi"].map((m) => (
              <button key={m} onClick={() => setMethod(m)}
                style={{ ...s.methodBtn, background: method === m ? "linear-gradient(135deg,#7c3aed,#a855f7)" : "#fff", color: method === m ? "#fff" : "#555", border: method === m ? "none" : "1.5px solid #e5e7eb", boxShadow: method === m ? "0 4px 12px rgba(124,58,237,0.3)" : "none" }}>
                {m === "card" ? "💳 Card" : "📱 UPI"}
              </button>
            ))}
          </div>

          <form onSubmit={handlePay} style={s.form}>
            {method === "card" ? (
              <>
                <div style={s.field}>
                  <label style={s.label}>Cardholder Name</label>
                  <input style={{ ...s.input, borderColor: errors.name ? "#fca5a5" : "#e5e7eb" }}
                    placeholder="Name on card" value={card.name}
                    onChange={(e) => setCard({ ...card, name: e.target.value })} />
                  {errors.name && <span style={s.err}>{errors.name}</span>}
                </div>
                <div style={s.field}>
                  <label style={s.label}>Card Number</label>
                  <div style={s.inputIcon}>
                    <span style={s.icon}>💳</span>
                    <input style={{ ...s.inputWithIcon, borderColor: errors.number ? "#fca5a5" : "#e5e7eb" }}
                      placeholder="1234 5678 9012 3456" value={card.number}
                      onChange={(e) => setCard({ ...card, number: formatCard(e.target.value) })} />
                  </div>
                  {errors.number && <span style={s.err}>{errors.number}</span>}
                </div>
                <div style={s.row}>
                  <div style={s.field}>
                    <label style={s.label}>Expiry Date</label>
                    <input style={{ ...s.input, borderColor: errors.expiry ? "#fca5a5" : "#e5e7eb" }}
                      placeholder="MM/YY" value={card.expiry}
                      onChange={(e) => setCard({ ...card, expiry: formatExpiry(e.target.value) })} />
                    {errors.expiry && <span style={s.err}>{errors.expiry}</span>}
                  </div>
                  <div style={s.field}>
                    <label style={s.label}>CVV</label>
                    <input style={{ ...s.input, borderColor: errors.cvv ? "#fca5a5" : "#e5e7eb" }}
                      placeholder="•••" type="password" maxLength={4} value={card.cvv}
                      onChange={(e) => setCard({ ...card, cvv: e.target.value.replace(/\D/g, "") })} />
                    {errors.cvv && <span style={s.err}>{errors.cvv}</span>}
                  </div>
                </div>
                <div style={s.cardBrands}>
                  {["VISA", "MC", "RUPAY", "AMEX"].map((b) => (
                    <span key={b} style={s.cardBrand}>{b}</span>
                  ))}
                </div>
              </>
            ) : (
              <div style={s.field}>
                <label style={s.label}>UPI ID</label>
                <div style={s.inputIcon}>
                  <span style={s.icon}>📱</span>
                  <input style={{ ...s.inputWithIcon, borderColor: errors.upi ? "#fca5a5" : "#e5e7eb" }}
                    placeholder="yourname@upi" value={upi}
                    onChange={(e) => setUpi(e.target.value)} />
                </div>
                {errors.upi && <span style={s.err}>{errors.upi}</span>}
                <div style={s.upiApps}>
                  {["GPay", "PhonePe", "Paytm", "BHIM"].map((app) => (
                    <span key={app} style={s.upiApp}>{app}</span>
                  ))}
                </div>
              </div>
            )}

            <button style={{ ...s.payBtn, opacity: loading ? 0.8 : 1 }} type="submit" disabled={loading}>
              {loading ? (
                <span style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "10px" }}>
                  <span style={s.btnSpinner} /> Processing...
                </span>
              ) : `Pay ₹${total}`}
            </button>

            <div style={s.secure}>🔒 256-bit SSL encrypted · 100% secure payment</div>
          </form>
        </div>

        {/* Right — Order Summary */}
        <div style={s.summarySide}>
          <div style={s.summaryCard}>
            <h3 style={s.summaryTitle}>Order Summary</h3>
            <div style={s.coursePreview}>
              <img src={course.img} alt={course.title} style={s.courseThumb} />
              <div style={s.courseInfo}>
                <span style={s.courseTag}>{course.tag || "Course"}</span>
                <p style={s.courseName}>{course.title}</p>
                <p style={s.courseInstructor}>👨🏫 {course.instructor}</p>
                <div style={s.courseRating}>⭐ {course.rating || "4.8"} · 👥 {course.students || "5,000+"} students</div>
              </div>
            </div>

            <div style={s.divider} />

            <div style={s.priceRow}>
              <span style={s.priceLabel}>Course Price</span>
              <span style={s.priceVal}>₹{course.price}</span>
            </div>
            <div style={s.priceRow}>
              <span style={s.priceLabel}>GST (18%)</span>
              <span style={s.priceVal}>₹{gst}</span>
            </div>
            <div style={s.divider} />
            <div style={{ ...s.priceRow, marginTop: "4px" }}>
              <span style={s.totalLabel}>Total</span>
              <span style={s.totalVal}>₹{total}</span>
            </div>

            <div style={s.includes}>
              <p style={s.includesTitle}>This course includes:</p>
              {["Lifetime access", "Certificate of completion", "Downloadable resources", "Mobile & desktop access"].map((item) => (
                <div key={item} style={s.includeItem}>✅ {item}</div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const s = {
  notFound: { display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", minHeight: "60vh", gap: "16px" },
  nfTitle: { fontSize: "22px", fontWeight: "700", color: "#1e1e2e" },
  nfBtn: { background: "linear-gradient(135deg,#7c3aed,#a855f7)", color: "#fff", padding: "12px 28px", borderRadius: "12px", fontWeight: "700", fontSize: "15px" },

  page: { background: "#f8f7ff", minHeight: "100vh", padding: "40px 80px" },
  container: { display: "flex", gap: "40px", maxWidth: "1100px", margin: "0 auto", alignItems: "flex-start", flexWrap: "wrap" },

  formSide: { flex: "1 1 480px" },
  formHeader: { marginBottom: "28px" },
  backBtn: { fontSize: "13px", color: "#7c3aed", fontWeight: "600", display: "inline-block", marginBottom: "16px" },
  formTitle: { fontSize: "28px", fontWeight: "900", color: "#1e1e2e", marginBottom: "6px", letterSpacing: "-0.5px" },
  formSub: { fontSize: "14px", color: "#888" },

  methodRow: { display: "flex", gap: "12px", marginBottom: "28px" },
  methodBtn: { flex: 1, padding: "12px", borderRadius: "12px", cursor: "pointer", fontSize: "14px", fontWeight: "700", fontFamily: "Inter, sans-serif", transition: "all 0.2s" },

  form: { display: "flex", flexDirection: "column", gap: "20px" },
  field: { display: "flex", flexDirection: "column", gap: "6px" },
  label: { fontSize: "13px", fontWeight: "600", color: "#374151" },
  input: { padding: "12px 14px", borderRadius: "10px", border: "1.5px solid", fontSize: "14px", outline: "none", fontFamily: "Inter, sans-serif", boxSizing: "border-box", width: "100%" },
  inputIcon: { position: "relative" },
  icon: { position: "absolute", left: "14px", top: "50%", transform: "translateY(-50%)", fontSize: "16px" },
  inputWithIcon: { padding: "12px 14px 12px 42px", borderRadius: "10px", border: "1.5px solid", fontSize: "14px", outline: "none", fontFamily: "Inter, sans-serif", boxSizing: "border-box", width: "100%" },
  row: { display: "flex", gap: "16px" },
  err: { fontSize: "12px", color: "#dc2626", fontWeight: "500" },
  cardBrands: { display: "flex", gap: "8px", flexWrap: "wrap" },
  cardBrand: { background: "#f3f4f6", color: "#555", padding: "4px 12px", borderRadius: "6px", fontSize: "11px", fontWeight: "700", letterSpacing: "0.5px" },
  upiApps: { display: "flex", gap: "8px", flexWrap: "wrap", marginTop: "8px" },
  upiApp: { background: "#f3f0ff", color: "#7c3aed", padding: "4px 12px", borderRadius: "6px", fontSize: "11px", fontWeight: "700" },

  payBtn: {
    padding: "15px", background: "linear-gradient(135deg,#7c3aed,#a855f7)", color: "#fff",
    border: "none", borderRadius: "14px", fontWeight: "800", fontSize: "16px",
    cursor: "pointer", fontFamily: "Inter, sans-serif", boxShadow: "0 8px 24px rgba(124,58,237,0.4)",
    marginTop: "4px",
  },
  btnSpinner: { width: "18px", height: "18px", border: "3px solid rgba(255,255,255,0.3)", borderTop: "3px solid #fff", borderRadius: "50%", display: "inline-block", animation: "spin 0.7s linear infinite" },
  secure: { textAlign: "center", fontSize: "12px", color: "#aaa", fontWeight: "500" },

  summarySide: { flex: "0 0 320px" },
  summaryCard: { background: "#fff", borderRadius: "20px", padding: "28px", boxShadow: "0 4px 24px rgba(0,0,0,0.07)", border: "1px solid rgba(0,0,0,0.05)", position: "sticky", top: "88px" },
  summaryTitle: { fontSize: "16px", fontWeight: "800", color: "#1e1e2e", marginBottom: "20px" },
  coursePreview: { display: "flex", gap: "14px", marginBottom: "20px" },
  courseThumb: { width: "80px", height: "60px", borderRadius: "10px", objectFit: "cover", flexShrink: 0 },
  courseInfo: { flex: 1 },
  courseTag: { background: "#f3f0ff", color: "#7c3aed", padding: "2px 8px", borderRadius: "6px", fontSize: "10px", fontWeight: "700" },
  courseName: { fontSize: "13px", fontWeight: "700", color: "#1e1e2e", margin: "6px 0 4px", lineHeight: "1.4" },
  courseInstructor: { fontSize: "11px", color: "#888" },
  courseRating: { fontSize: "11px", color: "#f59e0b", fontWeight: "600", marginTop: "4px" },
  divider: { height: "1px", background: "#f3f4f6", margin: "16px 0" },
  priceRow: { display: "flex", justifyContent: "space-between", marginBottom: "10px" },
  priceLabel: { fontSize: "13px", color: "#888" },
  priceVal: { fontSize: "13px", fontWeight: "600", color: "#1e1e2e" },
  totalLabel: { fontSize: "15px", fontWeight: "800", color: "#1e1e2e" },
  totalVal: { fontSize: "18px", fontWeight: "900", color: "#7c3aed" },
  includes: { background: "#f9f7ff", borderRadius: "12px", padding: "16px", marginTop: "20px" },
  includesTitle: { fontSize: "12px", fontWeight: "700", color: "#374151", marginBottom: "10px", textTransform: "uppercase", letterSpacing: "0.5px" },
  includeItem: { fontSize: "12px", color: "#555", marginBottom: "6px", fontWeight: "500" },

  successWrap: { display: "flex", alignItems: "center", justifyContent: "center", minHeight: "100vh", background: "#f8f7ff", padding: "40px 20px" },
  successCard: { background: "#fff", borderRadius: "24px", padding: "48px 40px", maxWidth: "480px", width: "100%", textAlign: "center", boxShadow: "0 8px 40px rgba(0,0,0,0.1)" },
  successIcon: { fontSize: "64px", marginBottom: "16px" },
  successTitle: { fontSize: "28px", fontWeight: "900", color: "#1e1e2e", marginBottom: "8px" },
  successSub: { fontSize: "15px", color: "#888", marginBottom: "20px" },
  successCourse: { display: "flex", gap: "14px", alignItems: "center", background: "#f9f7ff", borderRadius: "14px", padding: "14px", marginBottom: "20px", textAlign: "left" },
  successImg: { width: "64px", height: "48px", borderRadius: "8px", objectFit: "cover", flexShrink: 0 },
  successCourseName: { fontSize: "14px", fontWeight: "700", color: "#1e1e2e", marginBottom: "4px" },
  successInstructor: { fontSize: "12px", color: "#888" },
  successAmount: { fontSize: "15px", color: "#555", marginBottom: "28px" },
  successBtns: { display: "flex", gap: "12px", justifyContent: "center", flexWrap: "wrap" },
  btnPrimary: { background: "linear-gradient(135deg,#7c3aed,#a855f7)", color: "#fff", padding: "12px 28px", borderRadius: "12px", fontWeight: "700", fontSize: "14px", boxShadow: "0 4px 14px rgba(124,58,237,0.4)" },
  btnOutline: { background: "#fff", color: "#7c3aed", padding: "12px 28px", borderRadius: "12px", fontWeight: "700", fontSize: "14px", border: "2px solid #ede9fe" },
};
