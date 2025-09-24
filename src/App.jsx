import React, { useState, useEffect, useRef } from "react";

const STATUS_OPTIONS = [
  "Applied",
  "Phone Screen",
  "Technical Interview",
  "Offer",
  "Rejected",
  "Follow-up",
];

const allTestimonials = [
  {
    id: 1,
    name: "Anita K.",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
    text: "This tracker transformed how I manage my job search. The reminders help me never miss follow-ups!",
  },
  {
    id: 2,
    name: "Raj M.",
    image: "https://randomuser.me/api/portraits/men/46.jpg",
    text: "Powerful features and simple interface. I landed my job faster thanks to this tool.",
  },
  {
    id: 3,
    name: "Sarah L.",
    image: "https://randomuser.me/api/portraits/women/65.jpg",
    text: "The intuitive design and easy tracking keep me organized throughout my job hunt.",
  },
  {
    id: 4,
    name: "James T.",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
    text: "I appreciate the detailed notes and stage tracking — it's like having a personal assistant.",
  },
  {
    id: 5,
    name: "Monica S.",
    image: "https://randomuser.me/api/portraits/women/27.jpg",
    text: "The application tracker helped me prioritize my interviews and stay calm.",
  },
];

// Modal Popup for Login/Signup
function AuthModal({ type, onClose }) {
  const [formValues, setFormValues] = React.useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`${type} submitted: ` + JSON.stringify(formValues));
    onClose();
  };

  return (
    <div style={styles.modalOverlay}>
      <div style={styles.modalContent}>
        <h2 style={{ color: "#fbc531" }}>{type === "login" ? "Login" : "Sign Up"}</h2>
        <form onSubmit={handleSubmit} style={styles.authForm}>
          {type === "signup" && (
            <label style={styles.label}>
              Name:
              <input
                type="text"
                name="name"
                value={formValues.name}
                onChange={handleChange}
                required
                style={styles.input}
              />
            </label>
          )}
          <label style={styles.label}>
            Email:
            <input
              type="email"
              name="email"
              value={formValues.email}
              onChange={handleChange}
              required
              style={styles.input}
            />
          </label>
          <label style={styles.label}>
            Password:
            <input
              type="password"
              name="password"
              value={formValues.password}
              onChange={handleChange}
              required
              style={styles.input}
            />
          </label>
          <button type="submit" style={styles.authButton}>
            {type === "login" ? "Login" : "Sign Up"}
          </button>
          <button type="button" onClick={onClose} style={styles.closeButton}>
            Close
          </button>
        </form>
      </div>
    </div>
  );
}

// Left blue-yellow sidebar
function Sidebar() {
  return (
    <aside style={styles.sidebar}>
      <h2 style={{ color: "#fbc531", marginBottom: 10 }}>Job Tracker</h2>
      <p style={{ color: "white", fontSize: 14, lineHeight: 1.5 }}>
        Organize and track your job search easily. <br />
        Add reminders, stages, notes, and stay on top with instant updates.
      </p>
      <img
        style={styles.sidebarImage}
        src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=250&q=80"
        alt="Professional"
      />
    </aside>
  );
}

// Right black sidebar with infinite scroll testimonials
function RightSidebar() {
  const [testimonials, setTestimonials] = useState(allTestimonials.slice(0, 2));
  const containerRef = useRef();

  const loadMoreTestimonials = () => {
    setTestimonials((prev) => {
      const nextItems = allTestimonials.slice(prev.length, prev.length + 2);
      return [...prev, ...nextItems];
    });
  };

  // Intersection Observer to load more on scroll near bottom
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const handleScroll = () => {
      if (el.scrollTop + el.clientHeight >= el.scrollHeight - 100) {
        if (testimonials.length < allTestimonials.length) loadMoreTestimonials();
      }
    };

    el.addEventListener("scroll", handleScroll);
    return () => el.removeEventListener("scroll", handleScroll);
  }, [testimonials]);

  return (
    <aside style={styles.rightSidebar} ref={containerRef}>
      <h2 style={{ color: "#fbc531", marginBottom: 15 }}>What people say</h2>
      {testimonials.map(({ id, image, name, text }) => (
        <div key={id} style={styles.testimonial}>
          <img src={image} alt={name} style={styles.testimonialImage} />
          <div style={styles.testimonialContent}>
            <p style={styles.testimonialText}>"{text}"</p>
            <p style={styles.testimonialAuthor}>- {name}</p>
          </div>
        </div>
      ))}
      {testimonials.length === allTestimonials.length && (
        <p style={{ color: "#fbc531", fontSize: 14, textAlign: "center" }}>No more testimonials to load.</p>
      )}
    </aside>
  );
}

function App() {
  const [applications, setApplications] = useState([]);
  const [form, setForm] = useState({
    company: "",
    position: "",
    status: STATUS_OPTIONS[0],
    appliedDate: "",
    followUpDate: "",
    notes: "",
  });
  const [authModal, setAuthModal] = useState(null);

  useEffect(() => {
    const storedApps = localStorage.getItem("applications");
    if (storedApps) setApplications(JSON.parse(storedApps));
  }, []);

  useEffect(() => {
    localStorage.setItem("applications", JSON.stringify(applications));
  }, [applications]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const addApplication = (e) => {
    e.preventDefault();
    if (!form.company || !form.position || !form.appliedDate) return;
    const newApp = { id: Date.now(), ...form };
    setApplications((prev) => [...prev, newApp]);
    setForm({
      company: "",
      position: "",
      status: STATUS_OPTIONS[0],
      appliedDate: "",
      followUpDate: "",
      notes: "",
    });
  };

  const updateApplication = (id, field, value) => {
    setApplications((prev) =>
      prev.map((app) => (app.id === id ? { ...app, [field]: value } : app))
    );
  };

  const deleteApplication = (id) => {
    setApplications((prev) => prev.filter((app) => app.id !== id));
  };

  return (
    <div style={styles.page}>
      <Sidebar />
      <main style={styles.main}>
        <header style={styles.header}>
          <h1>Job Application Tracker</h1>
          <p>Track & Organize Your Job Search Efficiently</p>
          <div style={{ marginTop: 10 }}>
            <button
              onClick={() => setAuthModal("login")}
              style={{ ...styles.authButton, marginRight: 10 }}
            >
              Login
            </button>
            <button onClick={() => setAuthModal("signup")} style={styles.authButton}>
              Sign Up
            </button>
          </div>
        </header>

        <form onSubmit={addApplication} style={styles.form}>
          <input
            type="text"
            name="company"
            placeholder="Company"
            value={form.company}
            onChange={handleChange}
            required
            style={styles.input}
          />
          <input
            type="text"
            name="position"
            placeholder="Position"
            value={form.position}
            onChange={handleChange}
            required
            style={styles.input}
          />
          <select name="status" value={form.status} onChange={handleChange} style={styles.select}>
            {STATUS_OPTIONS.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
          <input
            type="date"
            name="appliedDate"
            value={form.appliedDate}
            onChange={handleChange}
            required
            style={styles.input}
          />
          <input
            type="date"
            name="followUpDate"
            value={form.followUpDate}
            onChange={handleChange}
            style={styles.input}
          />
          <textarea
            name="notes"
            placeholder="Add notes..."
            value={form.notes}
            onChange={handleChange}
            style={{ ...styles.textarea, gridColumn: "span 3" }}
          />
          <button type="submit" style={styles.submitButton}>
            Add Application
          </button>
        </form>

        <section style={styles.listSection}>
          <h2>Applications</h2>
          {applications.length === 0 ? (
            <p>No applications yet</p>
          ) : (
            <table style={styles.table}>
              <thead style={styles.thead}>
                <tr>
                  <th style={styles.th}>Company</th>
                  <th style={styles.th}>Position</th>
                  <th style={styles.th}>Status</th>
                  <th style={styles.th}>Applied</th>
                  <th style={styles.th}>Follow-Up</th>
                  <th style={styles.th}>Notes</th>
                  <th style={styles.th}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {applications.map((app) => (
                  <tr key={app.id} style={styles.tr}>
                    <td style={styles.td}>{app.company}</td>
                    <td style={styles.td}>{app.position}</td>
                    <td style={styles.td}>
                      <select
                        value={app.status}
                        onChange={(e) => updateApplication(app.id, "status", e.target.value)}
                        style={styles.select}
                      >
                        {STATUS_OPTIONS.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td style={styles.td}>{app.appliedDate}</td>
                    <td style={styles.td}>
                      <input
                        type="date"
                        value={app.followUpDate || ""}
                        onChange={(e) => updateApplication(app.id, "followUpDate", e.target.value)}
                        style={styles.input}
                      />
                    </td>
                    <td style={styles.td}>
                      <textarea
                        value={app.notes}
                        onChange={(e) => updateApplication(app.id, "notes", e.target.value)}
                        rows={2}
                        style={{ ...styles.textarea, height: "auto" }}
                      />
                    </td>
                    <td style={styles.td}>
                      <button
                        onClick={() => deleteApplication(app.id)}
                        style={styles.deleteButton}
                        title="Delete Application"
                      >
                        ×
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </section>
      </main>
      <RightSidebar />
      {authModal && <AuthModal type={authModal} onClose={() => setAuthModal(null)} />}
    </div>
  );
}

const styles = {
  // Outer page flex layout
  page: {
    display: "flex",
    height: "100vh",
    backgroundColor: "black",
  },
  // Left sidebar styles
  sidebar: {
    width: 270,
    backgroundColor: "#1e90ff",
    padding: 25,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    boxShadow: "4px 0 8px rgba(0,0,0,0.25)",
    borderTopRightRadius: 20,
    borderBottomRightRadius: 20,
  },
  sidebarImage: {
    marginTop: 20,
    width: "100%",
    borderRadius: 15,
    boxShadow: "0 4px 8px rgba(0,0,0,0.3)",
  },
  // Right sidebar styles with black background
  rightSidebar: {
    width: 300,
    backgroundColor: "black",
    borderLeft: "5px solid #fbc531",
    padding: 25,
    overflowY: "auto",
    boxShadow: "-4px 0 8px rgba(0,0,0,0.25)",
    borderTopLeftRadius: 20,
    borderBottomLeftRadius: 20,
  },
  testimonial: {
    display: "flex",
    marginBottom: 30,
    color: "white",
    alignItems: "center",
  },
  testimonialImage: {
    borderRadius: "50%",
    width: 55,
    height: 55,
    marginRight: 15,
    boxShadow: "0 0 8px #fbc531",
  },
  testimonialContent: {
    maxWidth: 220,
  },
  testimonialText: {
    fontStyle: "italic",
    marginBottom: 6,
    fontSize: 14,
  },
  testimonialAuthor: {
    fontWeight: "bold",
    fontSize: 13,
  },

  // Main content area in center
  main: {
    flexGrow: 1,
    padding: "30px 40px",
    overflowY: "auto",
    color: "white",
  },
  header: {
    textAlign: "center",
    marginBottom: 30,
  },
  authButton: {
    backgroundColor: "#fbc531",
    color: "black",
    border: "none",
    padding: "10px 20px",
    fontWeight: "bold",
    borderRadius: 12,
    cursor: "pointer",
  },
  form: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr 1fr",
    gap: 15,
    marginBottom: 40,
  },
  input: {
    padding: 12,
    borderRadius: 10,
    border: "2px solid #fbc531",
    fontSize: 16,
    backgroundColor: "#22407a",
    color: "white",
  },
  select: {
    padding: 12,
    borderRadius: 10,
    border: "2px solid #fbc531",
    fontSize: 16,
    backgroundColor: "#22407a",
    color: "white",
  },
  textarea: {
    padding: 12,
    borderRadius: 10,
    border: "2px solid #fbc531",
    fontFamily: "inherit",
    fontSize: 16,
    backgroundColor: "#22407a",
    color: "white",
    resize: "vertical",
  },
  submitButton: {
    gridColumn: "span 3",
    backgroundColor: "#fbc531",
    color: "black",
    padding: 14,
    fontWeight: "bold",
    border: "none",
    borderRadius: 12,
    cursor: "pointer",
    fontSize: 20,
  },
  listSection: {
    overflowX: "auto",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    backgroundColor: "rgba(255,255,255,0.1)",
    borderRadius: 15,
  },
  thead: {
    backgroundColor: "#fbc531",
    color: "black",
    fontWeight: "bold",
  },
  th: {
    padding: 18,
  },
  tr: {
    borderBottom: "1px solid rgba(255,255,255,0.15)",
  },
  td: {
    padding: 14,
    verticalAlign: "top",
    color: "white",
  },
  deleteButton: {
    backgroundColor: "#ff4757",
    border: "none",
    borderRadius: 14,
    color: "white",
    fontWeight: "bold",
    cursor: "pointer",
    fontSize: 20,
    padding: "4px 14px",
  },

  // Modal overlay and content
  modalOverlay: {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0,0,0,0.75)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 1000,
  },
  modalContent: {
    backgroundColor: "#1e90ff",
    padding: 35,
    borderRadius: 18,
    width: 380,
    boxShadow: "0 5px 25px rgba(0,0,0,0.8)",
    color: "white",
    textAlign: "center",
  },
  authForm: {
    display: "flex",
    flexDirection: "column",
  },
  label: {
    textAlign: "left",
    marginBottom: 16,
    fontWeight: "600",
  },
  authButton: {
    backgroundColor: "#fbc531",
    border: "none",
    borderRadius: 12,
    padding: 14,
    cursor: "pointer",
    fontWeight: "700",
    marginTop: 22,
    fontSize: 18,
    color: "black",
  },
  closeButton: {
    marginTop: 18,
    backgroundColor: "#ff4757",
    border: "none",
    borderRadius: 12,
    padding: 14,
    cursor: "pointer",
    fontWeight: "700",
    color: "white",
    fontSize: 18,
  },
};

export default App;
