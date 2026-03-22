import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useRef, useState, useEffect } from "react";

const HERO_IMG = "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1600&q=80";
const FEATURE_IMGS = [
  "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=400&q=80",
  "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&q=80",
  "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=400&q=80",
  "https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&q=80",
];

const features = [
  { icon: "🎯", title: "Expert Instructors", desc: "Learn from industry professionals with real-world experience.", img: FEATURE_IMGS[0] },
  { icon: "📱", title: "Learn Anywhere", desc: "Access your courses on any device, anytime, anywhere.", img: FEATURE_IMGS[1] },
  { icon: "🏆", title: "Earn Certificates", desc: "Get recognized for your achievements with course certificates.", img: FEATURE_IMGS[2] },
  { icon: "💬", title: "Community Support", desc: "Join a community of learners and get help when you need it.", img: FEATURE_IMGS[3] },
];

const categories = [
  { name: "Web Development", count: "120+ courses", color: "#7c3aed", img: "https://images.unsplash.com/photo-1547658719-da2b51169166?w=300&q=80" },
  { name: "Data Science", count: "85+ courses", color: "#2563eb", img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=300&q=80" },
  { name: "Design", count: "60+ courses", color: "#db2777", img: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=300&q=80" },
  { name: "Business", count: "95+ courses", color: "#d97706", img: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=300&q=80" },
  { name: "Marketing", count: "45+ courses", color: "#059669", img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=300&q=80" },
  { name: "Photography", count: "30+ courses", color: "#dc2626", img: "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=300&q=80" },
];

const heroSlides = [
  {
    title: "React for Beginners",
    instructor: "John Smith",
    rating: "4.9",
    students: "12,400",
    price: "Free",
    tag: "Web Dev",
    tagColor: "#7c3aed",
    img: "https://images.unsplash.com/photo-1547658719-da2b51169166?w=500&q=80",
  },
  {
    title: "Data Science Bootcamp",
    instructor: "Sarah Lee",
    rating: "4.8",
    students: "9,200",
    price: "₹3,999",
    tag: "Data Science",
    tagColor: "#2563eb",
    img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500&q=80",
  },
  {
    title: "UI/UX Design Mastery",
    instructor: "Emma Davis",
    rating: "4.9",
    students: "7,800",
    price: "₹2,999",
    tag: "Design",
    tagColor: "#db2777",
    img: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=500&q=80",
  },
  {
    title: "Business Strategy",
    instructor: "Mark Wilson",
    rating: "4.7",
    students: "5,600",
    price: "₹4,999",
    tag: "Business",
    tagColor: "#d97706",
    img: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=500&q=80",
  },
  {
    title: "Digital Marketing",
    instructor: "Lisa Chen",
    rating: "4.8",
    students: "8,100",
    price: "₹1,999",
    tag: "Marketing",
    tagColor: "#059669",
    img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=500&q=80",
  },
];

function HeroCourseCarousel() {
  const [current, setCurrent] = useState(0);
  const total = heroSlides.length;

  useEffect(() => {
    const t = setInterval(() => setCurrent((p) => (p + 1) % total), 3000);
    return () => clearInterval(t);
  }, [total]);

  const slide = heroSlides[current];

  return (
    <div style={cs.root}>
      {/* Card image */}
      <div style={cs.imgWrap}>
        <img src={slide.img} alt={slide.title} style={cs.img} />
        <div style={cs.imgOverlay} />
        <span style={{ ...cs.tag, background: slide.tagColor }}>{slide.tag}</span>
        <div style={cs.floatRating}>⭐ {slide.rating}</div>
      </div>

      {/* Card body */}
      <div style={cs.body}>
        <h3 style={cs.title}>{slide.title}</h3>
        <p style={cs.instructor}>👨🏫 {slide.instructor}</p>
        <div style={cs.meta}>
          <span style={cs.students}>👥 {slide.students} students</span>
          <span style={{ ...cs.price, color: slide.price === "Free" ? "#059669" : "#a78bfa" }}>
            {slide.price}
          </span>
        </div>
        <Link to="/courses" style={cs.enrollBtn}>Enroll Now →</Link>
      </div>

      {/* Dots */}
      <div style={cs.dots}>
        {heroSlides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            style={{
              ...cs.dot,
              width: i === current ? "22px" : "7px",
              background: i === current ? "#a78bfa" : "rgba(255,255,255,0.35)",
            }}
          />
        ))}
      </div>

      {/* Prev / Next */}
      <button style={{ ...cs.arrow, left: "12px" }} onClick={() => setCurrent((p) => (p - 1 + total) % total)}>‹</button>
      <button style={{ ...cs.arrow, right: "12px" }} onClick={() => setCurrent((p) => (p + 1) % total)}>›</button>
    </div>
  );
}

export default function Home() {
  const { user } = useAuth();

  return (
    <div style={{ background: "#f8f7ff" }}>
      {/* Hero */}
      <div style={{ ...s.hero, backgroundImage: `url('${HERO_IMG}')` }}>
        <div style={s.overlay}>
          <div style={s.heroContent}>
            <div style={s.badge}>🚀 &nbsp;#1 Online Learning Platform</div>
            <h1 style={s.heroTitle}>
              Unlock Your <br />
              <span style={s.gradient}>Full Potential</span>
            </h1>
            <p style={s.heroSub}>
              Discover world-class courses taught by expert instructors.
              Grow your skills, advance your career, and achieve your goals.
            </p>
            <div style={s.heroActions}>
              <Link to="/courses" style={s.btnPrimary}>Browse Courses →</Link>
              {!user && <Link to="/register" style={s.btnGlass}>Start for Free</Link>}
            </div>
            <div style={s.stats}>
              {[["500+", "Courses"], ["10k+", "Students"], ["50+", "Instructors"], ["4.9★", "Rating"]].map(([num, label]) => (
                <div key={label} style={s.statItem}>
                  <span style={s.statNum}>{num}</span>
                  <span style={s.statLabel}>{label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Courses Carousel on right side of hero */}
          <div style={s.heroRight}>
            <HeroCourseCarousel />
          </div>
        </div>
      </div>

      {/* Explore Categories — restored to original position */}
      <div style={s.section}>
        <div style={s.sectionHeader}>
          <h2 style={s.sectionTitle}>Explore Categories</h2>
          <p style={s.sectionSub}>Find the perfect course for your goals</p>
        </div>
        <div style={s.catGrid}>
          {categories.map((cat) => (
            <Link to="/courses" key={cat.name} style={s.catCard}>
              <div style={s.catImgWrap}>
                <img src={cat.img} alt={cat.name} style={s.catImg} />
                <div style={{ ...s.catOverlay, background: cat.color + "cc" }} />
                <span style={s.catIcon}>{cat.name[0]}</span>
              </div>
              <div style={s.catInfo}>
                <span style={s.catName}>{cat.name}</span>
                <span style={{ ...s.catCount, color: cat.color }}>{cat.count}</span>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Features */}
      <div style={{ ...s.section, background: "linear-gradient(135deg,#1e1e2e 0%,#2d1b69 100%)", padding: "80px" }}>
        <div style={s.sectionHeader}>
          <h2 style={{ ...s.sectionTitle, color: "#fff" }}>Why Choose CourseApp?</h2>
          <p style={{ ...s.sectionSub, color: "rgba(255,255,255,0.6)" }}>Everything you need to learn and grow</p>
        </div>
        <div style={s.featGrid}>
          {features.map((f) => (
            <div key={f.title} style={s.featCard}>
              <div style={s.featImgWrap}>
                <img src={f.img} alt={f.title} style={s.featImg} />
                <div style={s.featImgOverlay} />
                <span style={s.featEmoji}>{f.icon}</span>
              </div>
              <h3 style={s.featTitle}>{f.title}</h3>
              <p style={s.featDesc}>{f.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Testimonial Banner */}
      <div style={s.testimonialBanner}>
        <img src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=1400&q=80" alt="students" style={s.testimonialBg} />
        <div style={s.testimonialOverlay}>
          <h2 style={s.testimonialTitle}>Join 10,000+ Learners Worldwide</h2>
          <p style={s.testimonialSub}>Real students. Real results. Real careers.</p>
          <div style={s.testimonialAvatars}>
            {[
              "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=60&q=80",
              "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=60&q=80",
              "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=60&q=80",
              "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=60&q=80",
            ].map((src, i) => (
              <img key={i} src={src} alt="student" style={{ ...s.avatar, marginLeft: i > 0 ? "-12px" : 0 }} />
            ))}
            <span style={s.avatarCount}>+9,996 more</span>
          </div>
        </div>
      </div>

      {/* CTA */}
      {!user && (
        <div style={s.cta}>
          <div style={s.ctaContent}>
            <h2 style={s.ctaTitle}>Ready to Start Learning?</h2>
            <p style={s.ctaSub}>Join thousands of students already learning on CourseApp</p>
            <div style={{ display: "flex", gap: "16px", justifyContent: "center", flexWrap: "wrap" }}>
              <Link to="/register" style={s.ctaBtn}>Create Free Account</Link>
              <Link to="/courses" style={s.ctaBtnOutline}>Browse Courses</Link>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer style={s.footer}>
        <div style={s.footerInner}>
          <div style={s.footerBrand}>
            <span style={{ fontSize: "22px" }}>🎓</span>
            <span style={s.footerBrandText}>CourseApp</span>
          </div>
          <p style={s.footerText}>© 2025 CourseApp. All rights reserved. Built with ❤️ for learners.</p>
        </div>
      </footer>
    </div>
  );
}

const s = {
  hero: {
    minHeight: "92vh", backgroundSize: "cover", backgroundPosition: "center",
    backgroundRepeat: "no-repeat", position: "relative",
  },
  overlay: {
    minHeight: "92vh",
    background: "linear-gradient(135deg, rgba(10,6,30,0.92) 0%, rgba(76,29,149,0.75) 60%, rgba(10,6,30,0.5) 100%)",
    display: "flex", alignItems: "center", justifyContent: "space-between",
    padding: "60px 80px", gap: "40px",
  },
  heroContent: { maxWidth: "580px", color: "#fff", flex: 1 },
  badge: {
    display: "inline-flex", alignItems: "center",
    background: "rgba(124,58,237,0.25)", backdropFilter: "blur(10px)",
    border: "1px solid rgba(167,139,250,0.4)", padding: "8px 18px",
    borderRadius: "24px", fontSize: "13px", marginBottom: "28px",
    color: "#c4b5fd", fontWeight: "600", letterSpacing: "0.3px",
  },
  heroTitle: {
    fontSize: "62px", fontWeight: "900", lineHeight: "1.05",
    marginBottom: "22px", letterSpacing: "-2px",
  },
  gradient: {
    background: "linear-gradient(135deg,#a78bfa,#f472b6)",
    WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
  },
  heroSub: {
    fontSize: "17px", lineHeight: "1.75", color: "rgba(255,255,255,0.75)",
    marginBottom: "36px", maxWidth: "500px",
  },
  heroActions: { display: "flex", gap: "14px", flexWrap: "wrap", marginBottom: "48px" },
  btnPrimary: {
    background: "linear-gradient(135deg,#7c3aed,#a855f7)", color: "#fff",
    padding: "14px 32px", borderRadius: "12px", fontWeight: "700", fontSize: "15px",
    boxShadow: "0 8px 24px rgba(124,58,237,0.5)", display: "inline-block",
  },
  btnGlass: {
    background: "rgba(255,255,255,0.1)", backdropFilter: "blur(10px)",
    color: "#fff", padding: "14px 32px", borderRadius: "12px",
    fontWeight: "700", fontSize: "15px", border: "1px solid rgba(255,255,255,0.25)",
    display: "inline-block",
  },
  stats: { display: "flex", gap: "32px", flexWrap: "wrap" },
  statItem: { display: "flex", flexDirection: "column", gap: "2px" },
  statNum: { fontSize: "22px", fontWeight: "800", color: "#fff" },
  statLabel: { fontSize: "12px", color: "rgba(255,255,255,0.55)", fontWeight: "500" },
  heroRight: {
    flex: "0 0 360px", display: "flex", alignItems: "center", justifyContent: "center",
  },

  // Explore Categories
  section: { padding: "80px 80px", background: "#f8f7ff" },
  sectionHeader: { textAlign: "center", marginBottom: "48px" },
  sectionTitle: { fontSize: "38px", fontWeight: "800", color: "#1e1e2e", marginBottom: "10px", letterSpacing: "-1px" },
  sectionSub: { fontSize: "16px", color: "#888" },
  catGrid: {
    display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
    gap: "20px", maxWidth: "1200px", margin: "0 auto",
  },
  catCard: {
    background: "#fff", borderRadius: "16px", overflow: "hidden",
    boxShadow: "0 4px 20px rgba(0,0,0,0.06)", textDecoration: "none",
    border: "1px solid rgba(0,0,0,0.05)",
  },
  catImgWrap: { position: "relative", height: "120px", overflow: "hidden" },
  catImg: { width: "100%", height: "100%", objectFit: "cover" },
  catOverlay: { position: "absolute", inset: 0, opacity: 0.5 },
  catIcon: {
    position: "absolute", top: "50%", left: "50%",
    transform: "translate(-50%,-50%)",
    fontSize: "32px", fontWeight: "900", color: "#fff",
    textShadow: "0 2px 8px rgba(0,0,0,0.3)",
  },
  catInfo: { padding: "14px 16px", display: "flex", flexDirection: "column", gap: "4px" },
  catName: { fontSize: "14px", fontWeight: "700", color: "#1e1e2e" },
  catCount: { fontSize: "12px", fontWeight: "600" },

  // Features
  featGrid: {
    display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
    gap: "24px", maxWidth: "1100px", margin: "0 auto",
  },
  featCard: {
    background: "rgba(255,255,255,0.05)", backdropFilter: "blur(10px)",
    border: "1px solid rgba(255,255,255,0.1)", borderRadius: "20px",
    overflow: "hidden",
  },
  featImgWrap: { position: "relative", height: "160px", overflow: "hidden" },
  featImg: { width: "100%", height: "100%", objectFit: "cover" },
  featImgOverlay: { position: "absolute", inset: 0, background: "rgba(10,6,30,0.5)" },
  featEmoji: {
    position: "absolute", top: "50%", left: "50%",
    transform: "translate(-50%,-50%)", fontSize: "40px",
  },
  featTitle: { fontSize: "16px", fontWeight: "700", color: "#fff", padding: "16px 20px 6px" },
  featDesc: { fontSize: "13px", color: "rgba(255,255,255,0.6)", padding: "0 20px 20px", lineHeight: "1.6" },

  // Testimonial
  testimonialBanner: { position: "relative", height: "320px", overflow: "hidden" },
  testimonialBg: { width: "100%", height: "100%", objectFit: "cover" },
  testimonialOverlay: {
    position: "absolute", inset: 0,
    background: "linear-gradient(135deg,rgba(10,6,30,0.88),rgba(76,29,149,0.8))",
    display: "flex", flexDirection: "column", alignItems: "center",
    justifyContent: "center", gap: "12px",
  },
  testimonialTitle: { fontSize: "36px", fontWeight: "800", color: "#fff", letterSpacing: "-1px" },
  testimonialSub: { fontSize: "16px", color: "rgba(255,255,255,0.7)" },
  testimonialAvatars: { display: "flex", alignItems: "center", marginTop: "8px" },
  avatar: { width: "44px", height: "44px", borderRadius: "50%", border: "3px solid #fff", objectFit: "cover" },
  avatarCount: { color: "rgba(255,255,255,0.8)", fontSize: "13px", fontWeight: "600", marginLeft: "12px" },

  // CTA
  cta: {
    background: "linear-gradient(135deg,#1e1e2e 0%,#4c1d95 100%)",
    padding: "80px 40px", textAlign: "center",
  },
  ctaContent: { maxWidth: "600px", margin: "0 auto" },
  ctaTitle: { fontSize: "40px", fontWeight: "800", color: "#fff", marginBottom: "14px", letterSpacing: "-1px" },
  ctaSub: { fontSize: "16px", color: "rgba(255,255,255,0.65)", marginBottom: "36px" },
  ctaBtn: {
    display: "inline-block", background: "linear-gradient(135deg,#7c3aed,#a855f7)",
    color: "#fff", padding: "15px 40px", borderRadius: "12px",
    fontWeight: "700", fontSize: "16px", boxShadow: "0 8px 24px rgba(124,58,237,0.5)",
  },
  ctaBtnOutline: {
    display: "inline-block", background: "transparent",
    color: "#fff", padding: "15px 40px", borderRadius: "12px",
    fontWeight: "700", fontSize: "16px", border: "2px solid rgba(255,255,255,0.3)",
  },

  // Footer
  footer: { background: "#0a061e", padding: "28px 80px" },
  footerInner: { display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "12px" },
  footerBrand: { display: "flex", alignItems: "center", gap: "8px" },
  footerBrandText: { color: "#a78bfa", fontWeight: "800", fontSize: "18px" },
  footerText: { color: "rgba(255,255,255,0.35)", fontSize: "13px" },
};

// Hero Course Carousel styles
const cs = {
  root: {
    width: "340px", borderRadius: "24px", overflow: "hidden",
    background: "rgba(255,255,255,0.08)", backdropFilter: "blur(20px)",
    border: "1px solid rgba(255,255,255,0.15)",
    boxShadow: "0 32px 80px rgba(0,0,0,0.4)",
    position: "relative",
  },
  imgWrap: { position: "relative", height: "200px", overflow: "hidden" },
  img: { width: "100%", height: "100%", objectFit: "cover", transition: "opacity 0.4s ease" },
  imgOverlay: {
    position: "absolute", inset: 0,
    background: "linear-gradient(to bottom, transparent 40%, rgba(10,6,30,0.7))",
  },
  tag: {
    position: "absolute", top: "14px", left: "14px",
    color: "#fff", padding: "4px 12px", borderRadius: "20px",
    fontSize: "11px", fontWeight: "800", letterSpacing: "0.3px",
  },
  floatRating: {
    position: "absolute", top: "14px", right: "14px",
    background: "rgba(0,0,0,0.55)", backdropFilter: "blur(8px)",
    color: "#fbbf24", padding: "4px 10px", borderRadius: "20px",
    fontSize: "12px", fontWeight: "700",
  },
  body: { padding: "18px 20px 14px" },
  title: { fontSize: "16px", fontWeight: "800", color: "#fff", marginBottom: "6px", lineHeight: "1.3" },
  instructor: { fontSize: "12px", color: "rgba(255,255,255,0.6)", marginBottom: "12px" },
  meta: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "14px" },
  students: { fontSize: "12px", color: "rgba(255,255,255,0.55)" },
  price: { fontSize: "16px", fontWeight: "800" },
  enrollBtn: {
    display: "block", textAlign: "center",
    background: "linear-gradient(135deg,#7c3aed,#a855f7)", color: "#fff",
    padding: "10px", borderRadius: "10px", fontWeight: "700", fontSize: "13px",
    textDecoration: "none", boxShadow: "0 4px 14px rgba(124,58,237,0.45)",
  },
  dots: {
    display: "flex", justifyContent: "center", alignItems: "center",
    gap: "6px", padding: "12px 0 16px",
  },
  dot: {
    height: "7px", borderRadius: "4px",
    border: "none", cursor: "pointer", padding: 0,
    transition: "width 0.3s ease, background 0.3s ease",
  },
  arrow: {
    position: "absolute", top: "90px",
    width: "30px", height: "30px", borderRadius: "50%",
    background: "rgba(255,255,255,0.15)", backdropFilter: "blur(8px)",
    border: "1px solid rgba(255,255,255,0.25)",
    color: "#fff", fontSize: "18px", cursor: "pointer",
    display: "flex", alignItems: "center", justifyContent: "center",
    zIndex: 10, fontFamily: "Inter, sans-serif",
  },
};
