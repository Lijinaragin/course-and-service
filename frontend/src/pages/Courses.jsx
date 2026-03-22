import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";

const STATIC_COURSES = [
  { id: "s1", title: "React.js Complete Guide", description: "Master React from scratch — hooks, context, Redux and real projects.", instructor: "Rahul Sharma", price: 1999, img: "https://images.unsplash.com/photo-1547658719-da2b51169166?w=400&q=80", tag: "Web Dev", rating: "4.9", students: "18,400" },
  { id: "s2", title: "Python for Data Science", description: "Learn Python, Pandas, NumPy, Matplotlib and machine learning basics.", instructor: "Priya Nair", price: 2499, img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&q=80", tag: "Data Science", rating: "4.8", students: "14,200" },
  { id: "s3", title: "UI/UX Design Bootcamp", description: "Design stunning interfaces using Figma, wireframing and prototyping.", instructor: "Ananya Iyer", price: 1799, img: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&q=80", tag: "Design", rating: "4.9", students: "9,800" },
  { id: "s4", title: "Digital Marketing Mastery", description: "SEO, Google Ads, social media marketing and analytics all in one course.", instructor: "Vikram Mehta", price: 1499, img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&q=80", tag: "Marketing", rating: "4.7", students: "11,600" },
  { id: "s5", title: "Node.js & Express Backend", description: "Build scalable REST APIs with Node.js, Express, MongoDB and JWT auth.", instructor: "Arjun Patel", price: 2199, img: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&q=80", tag: "Backend", rating: "4.8", students: "8,300" },
  { id: "s6", title: "Business Strategy & Management", description: "Learn strategic planning, leadership and business growth frameworks.", instructor: "Sunita Rao", price: 3499, img: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=400&q=80", tag: "Business", rating: "4.7", students: "6,100" },
  { id: "s7", title: "Machine Learning A-Z", description: "Supervised, unsupervised learning, neural networks and model deployment.", instructor: "Dr. Kiran Bose", price: 3999, img: "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=400&q=80", tag: "AI/ML", rating: "4.9", students: "21,000" },
  { id: "s8", title: "Photography Fundamentals", description: "Master composition, lighting, DSLR settings and photo editing in Lightroom.", instructor: "Meera Joshi", price: 999, img: "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=400&q=80", tag: "Photography", rating: "4.8", students: "7,500" },
  { id: "s9", title: "Full Stack Web Development", description: "HTML, CSS, JavaScript, React, Node.js and MongoDB — complete MERN stack.", instructor: "Rohit Gupta", price: 4999, img: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=400&q=80", tag: "Full Stack", rating: "4.9", students: "25,300" },
  { id: "s10", title: "Excel & Data Analysis", description: "Advanced Excel, pivot tables, VLOOKUP, Power BI and data dashboards.", instructor: "Deepa Krishnan", price: 799, img: "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=400&q=80", tag: "Analytics", rating: "4.6", students: "13,700" },
  { id: "s11", title: "Flutter App Development", description: "Build beautiful cross-platform iOS and Android apps with Flutter & Dart.", instructor: "Nikhil Verma", price: 2999, img: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400&q=80", tag: "Mobile Dev", rating: "4.8", students: "10,200" },
  { id: "s12", title: "Graphic Design with Canva", description: "Create logos, social media posts, presentations and brand kits easily.", instructor: "Pooja Desai", price: 0, img: "https://images.unsplash.com/photo-1626785774573-4b799315345d?w=400&q=80", tag: "Design", rating: "4.7", students: "16,800" },
  { id: "s13", title: "AWS Cloud Practitioner", description: "Get certified in AWS — EC2, S3, Lambda, IAM and cloud architecture.", instructor: "Sanjay Kumar", price: 3299, img: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&q=80", tag: "Cloud", rating: "4.8", students: "9,400" },
  { id: "s14", title: "Spoken English & Communication", description: "Improve fluency, pronunciation, grammar and professional communication.", instructor: "Kavitha Menon", price: 0, img: "https://images.unsplash.com/photo-1543269865-cbf427effbad?w=400&q=80", tag: "Language", rating: "4.9", students: "30,100" },
  { id: "s15", title: "Ethical Hacking & Cybersecurity", description: "Learn penetration testing, network security, and ethical hacking tools.", instructor: "Aditya Singh", price: 4499, img: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=400&q=80", tag: "Security", rating: "4.8", students: "8,900" },
  { id: "s16", title: "Yoga & Mindfulness", description: "Daily yoga routines, breathing exercises and mindfulness for stress relief.", instructor: "Lakshmi Pillai", price: 0, img: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&q=80", tag: "Wellness", rating: "4.9", students: "22,500" },
];

export default function Courses() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [courses, setCourses] = useState([]);
  const [enrolled, setEnrolled] = useState([]);
  const [loading, setLoading] = useState(true);
  const [msg, setMsg] = useState({ text: "", type: "success" });
  const [search, setSearch] = useState("");
  const [activeTag, setActiveTag] = useState("All");

  useEffect(() => {
    fetchCourses();
    if (user) fetchProfile();
  }, [user]);

  const fetchCourses = async () => {
    try {
      const { data } = await api.get("/courses");
      const apiIds = new Set(data.map((c) => String(c.id)));
      const extras = STATIC_COURSES.filter((c) => !apiIds.has(String(c.id)));
      setCourses([...data, ...extras]);
    } catch {
      setCourses(STATIC_COURSES);
    } finally { setLoading(false); }
  };

  const fetchProfile = async () => {
    const { data } = await api.get("/user/profile");
    setEnrolled(data.enrollments.map((e) => e.courseId));
  };

  const flash = (text, type = "success") => {
    setMsg({ text, type });
    setTimeout(() => setMsg({ text: "", type: "success" }), 3000);
  };

  const handleEnroll = async (id, course) => {
    if (course.price > 0) {
      navigate("/payment", { state: { course } });
      return;
    }
    try {
      await api.post(`/courses/${id}/enroll`);
      setEnrolled((prev) => [...prev, id]);
      flash("Enrolled successfully! 🎉");
    } catch (err) { flash(err.response?.data?.message || "Error", "error"); }
  };

  const handleUnenroll = async (id) => {
    try {
      await api.delete(`/courses/${id}/enroll`);
      setEnrolled((prev) => prev.filter((c) => c !== id));
      flash("Unenrolled successfully.");
    } catch (err) { flash(err.response?.data?.message || "Error", "error"); }
  };

  const tags = ["All", ...new Set(courses.map((c) => c.tag).filter(Boolean))];

  const filtered = courses.filter((c) => {
    const matchSearch =
      c.title.toLowerCase().includes(search.toLowerCase()) ||
      (c.instructor || "").toLowerCase().includes(search.toLowerCase());
    const matchTag = activeTag === "All" || c.tag === activeTag;
    return matchSearch && matchTag;
  });

  const isStatic = (id) => typeof id === "string" && id.startsWith("s");

  if (loading) return (
    <div style={s.loadingWrap}>
      <div style={s.spinner} />
      <p style={s.loadingText}>Loading courses...</p>
    </div>
  );

  return (
    <div>
      {/* Header Banner */}
      <div style={s.banner}>
        <div style={s.bannerOverlay}>
          <h1 style={s.bannerTitle}>Explore All Courses</h1>
          <p style={s.bannerSub}>Discover {courses.length}+ courses to boost your skills</p>
          <div style={s.searchWrap}>
            <span style={s.searchIcon}>🔍</span>
            <input
              style={s.searchInput}
              placeholder="Search courses or instructors..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>
      </div>

      <div style={s.container}>
        {/* Tag Filter Bar */}
        <div style={s.tagBar}>
          {tags.map((tag) => (
            <button key={tag} onClick={() => setActiveTag(tag)}
              style={{
                ...s.tagBtn,
                background: activeTag === tag ? "linear-gradient(135deg,#7c3aed,#a855f7)" : "#fff",
                color: activeTag === tag ? "#fff" : "#555",
                border: activeTag === tag ? "none" : "1.5px solid #e5e7eb",
                boxShadow: activeTag === tag ? "0 4px 12px rgba(124,58,237,0.3)" : "none",
              }}>
              {tag}
            </button>
          ))}
        </div>

        {msg.text && (
          <div style={{ ...s.msgBox, background: msg.type === "error" ? "#fef2f2" : "#f0fdf4", color: msg.type === "error" ? "#dc2626" : "#16a34a", borderColor: msg.type === "error" ? "#fecaca" : "#bbf7d0" }}>
            {msg.text}
          </div>
        )}

        {filtered.length === 0 ? (
          <div style={s.empty}>
            <div style={s.emptyIcon}>📚</div>
            <h3 style={s.emptyTitle}>No courses found</h3>
            <p style={s.emptySub}>Try a different search term or category</p>
          </div>
        ) : (
          <>
            <p style={s.resultCount}>{filtered.length} course{filtered.length !== 1 ? "s" : ""} found</p>
            <div style={s.grid}>
              {filtered.map((course, i) => {
                const isEnrolled = enrolled.includes(course.id);
                const img = course.img || STATIC_COURSES[i % STATIC_COURSES.length].img;
                const rating = course.rating || `4.${(i % 3) + 7}`;
                const students = course.students || `${(i + 1) * 800}`;
                const tag = course.tag || "Course";
                return (
                  <div key={course.id} style={s.card}>
                    <div style={s.cardImgWrap}>
                      <img src={img} alt={course.title} style={s.cardImg} />
                      <div style={s.cardImgOverlay} />
                      <span style={s.tagBadge}>{tag}</span>
                      {course.price === 0 && <span style={s.freeBadge}>FREE</span>}
                      {isEnrolled && <span style={s.enrolledBadge}>✓ Enrolled</span>}
                    </div>
                    <div style={s.cardBody}>
                      <h3 style={s.cardTitle}>{course.title}</h3>
                      <p style={s.cardDesc}>{course.description || "No description available."}</p>
                      <div style={s.cardMeta}>
                        <span style={s.instructor}>👨🏫 {course.instructor || "Unknown"}</span>
                        <span style={s.rating}>⭐ {rating}</span>
                      </div>
                      <div style={s.studentRow}>👥 {students} students</div>
                      <div style={s.cardFooter}>
                        <span>
                          {course.price === 0 ? (
                            <span style={s.freeText}>Free</span>
                          ) : (
                            <span style={s.priceText}>₹{course.price}</span>
                          )}
                        </span>
                        {isStatic(course.id) ? (
                          user ? (
                            enrolled.includes(course.id) ? (
                              <button style={s.btnDanger} onClick={() => setEnrolled((p) => p.filter((c) => c !== course.id))}>Unenroll</button>
                            ) : (
                              course.price > 0 ? (
                                <button style={s.btnEnroll} onClick={() => navigate("/payment", { state: { course } })}>Enroll Now</button>
                              ) : (
                                <button style={s.btnEnroll} onClick={() => { setEnrolled((p) => [...p, course.id]); flash("Enrolled successfully! 🎉"); }}>Enroll Now</button>
                              )
                            )
                          ) : (
                            <span style={s.loginNote}>Login to enroll</span>
                          )
                        ) : user ? (
                          isEnrolled ? (
                            <button style={s.btnDanger} onClick={() => handleUnenroll(course.id)}>Unenroll</button>
                          ) : (
                            <button style={s.btnEnroll} onClick={() => handleEnroll(course.id, course)}>Enroll Now</button>
                          )
                        ) : (
                          <span style={s.loginNote}>Login to enroll</span>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

const s = {
  loadingWrap: { display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", minHeight: "60vh", gap: "16px" },
  spinner: { width: "40px", height: "40px", border: "4px solid #ede9fe", borderTop: "4px solid #7c3aed", borderRadius: "50%" },
  loadingText: { color: "#888", fontSize: "15px" },

  banner: {
    backgroundImage: "url('https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=1400&q=80')",
    backgroundSize: "cover", backgroundPosition: "center", minHeight: "280px",
  },
  bannerOverlay: {
    minHeight: "280px", background: "linear-gradient(135deg,rgba(10,6,30,0.9),rgba(76,29,149,0.8))",
    display: "flex", flexDirection: "column", alignItems: "center",
    justifyContent: "center", padding: "40px 20px", gap: "12px",
  },
  bannerTitle: { fontSize: "42px", fontWeight: "900", color: "#fff", letterSpacing: "-1.5px" },
  bannerSub: { fontSize: "16px", color: "rgba(255,255,255,0.7)", marginBottom: "8px" },
  searchWrap: { position: "relative", width: "100%", maxWidth: "520px" },
  searchIcon: { position: "absolute", left: "18px", top: "50%", transform: "translateY(-50%)", fontSize: "18px" },
  searchInput: {
    width: "100%", padding: "14px 20px 14px 50px", borderRadius: "14px", border: "none",
    fontSize: "15px", background: "rgba(255,255,255,0.95)", backdropFilter: "blur(10px)",
    outline: "none", boxSizing: "border-box", fontFamily: "Inter, sans-serif",
    boxShadow: "0 8px 32px rgba(0,0,0,0.2)",
  },

  container: { padding: "32px 80px", maxWidth: "1400px", margin: "0 auto" },

  tagBar: {
    display: "flex", flexWrap: "wrap", gap: "10px",
    marginBottom: "28px",
  },
  tagBtn: {
    padding: "8px 18px", borderRadius: "24px", cursor: "pointer",
    fontSize: "13px", fontWeight: "600", fontFamily: "Inter, sans-serif",
    transition: "all 0.2s",
  },

  msgBox: { padding: "14px 18px", borderRadius: "12px", marginBottom: "24px", fontSize: "14px", fontWeight: "600", border: "1px solid" },
  resultCount: { fontSize: "14px", color: "#888", marginBottom: "24px", fontWeight: "500" },

  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "28px" },
  card: {
    background: "#fff", borderRadius: "20px", overflow: "hidden",
    boxShadow: "0 4px 24px rgba(0,0,0,0.07)", border: "1px solid rgba(0,0,0,0.05)",
  },
  cardImgWrap: { position: "relative", height: "180px", overflow: "hidden" },
  cardImg: { width: "100%", height: "100%", objectFit: "cover" },
  cardImgOverlay: { position: "absolute", inset: 0, background: "linear-gradient(to bottom, transparent 50%, rgba(0,0,0,0.3))" },
  tagBadge: {
    position: "absolute", bottom: "12px", left: "12px",
    background: "rgba(124,58,237,0.85)", backdropFilter: "blur(6px)",
    color: "#fff", padding: "3px 10px", borderRadius: "20px", fontSize: "11px", fontWeight: "700",
  },
  freeBadge: {
    position: "absolute", top: "12px", left: "12px",
    background: "linear-gradient(135deg,#059669,#10b981)", color: "#fff",
    padding: "4px 10px", borderRadius: "8px", fontSize: "11px", fontWeight: "800",
  },
  enrolledBadge: {
    position: "absolute", top: "12px", right: "12px",
    background: "rgba(124,58,237,0.9)", color: "#fff",
    padding: "4px 10px", borderRadius: "8px", fontSize: "11px", fontWeight: "700",
  },
  cardBody: { padding: "18px 20px 20px" },
  cardTitle: { fontSize: "15px", fontWeight: "700", color: "#1e1e2e", marginBottom: "6px", lineHeight: "1.4" },
  cardDesc: { fontSize: "13px", color: "#888", marginBottom: "12px", lineHeight: "1.6", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" },
  cardMeta: { display: "flex", justifyContent: "space-between", marginBottom: "6px" },
  instructor: { fontSize: "12px", color: "#666", fontWeight: "500" },
  rating: { fontSize: "12px", color: "#f59e0b", fontWeight: "600" },
  studentRow: { fontSize: "12px", color: "#aaa", marginBottom: "14px", fontWeight: "500" },
  cardFooter: { display: "flex", justifyContent: "space-between", alignItems: "center" },
  freeText: { fontSize: "18px", fontWeight: "800", color: "#059669" },
  priceText: { fontSize: "18px", fontWeight: "800", color: "#7c3aed" },
  btnEnroll: {
    background: "linear-gradient(135deg,#7c3aed,#a855f7)", color: "#fff",
    border: "none", padding: "9px 20px", borderRadius: "10px",
    cursor: "pointer", fontWeight: "700", fontSize: "13px",
    boxShadow: "0 4px 12px rgba(124,58,237,0.35)", fontFamily: "Inter, sans-serif",
  },
  btnDanger: {
    background: "#fef2f2", color: "#dc2626", border: "1.5px solid #fecaca",
    padding: "9px 20px", borderRadius: "10px", cursor: "pointer",
    fontWeight: "700", fontSize: "13px", fontFamily: "Inter, sans-serif",
  },
  loginNote: { fontSize: "12px", color: "#aaa", fontStyle: "italic" },

  empty: { textAlign: "center", padding: "80px 20px" },
  emptyIcon: { fontSize: "64px", marginBottom: "16px" },
  emptyTitle: { fontSize: "22px", fontWeight: "700", color: "#1e1e2e", marginBottom: "8px" },
  emptySub: { fontSize: "15px", color: "#888" },
};
