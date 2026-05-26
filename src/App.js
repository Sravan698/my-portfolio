import { useState, useEffect, useRef } from "react";
import "./App.css";

const ADMIN_USER = "sravan";
const ADMIN_PASS = "sravan123";
const STORAGE_KEY = "sravan-portfolio-v2";

const defaultData = {
  hero: {
    name: "Thota Sravan Kumar",
    title: "Machine Learning Engineer | Full Stack Developer",
    bio: "Passionate developer skilled in Machine Learning, Full Stack Development, and Cloud Technologies. I build scalable applications and AI-powered solutions.",
    profileImg: "",
    resumeUrl: "",
    githubUrl: "",
    linkedinUrl: "",
    available: true,
  },
  about:
    "B.Tech Information Technology student passionate about AI/ML, Web Development, and Cloud Computing. Strong problem-solving skills with experience in scalable applications and deep learning solutions.",
  skills: [
    { id: 1, category: "Programming", items: ["Python", "JavaScript", "SQL"] },
    { id: 2, category: "Machine Learning", items: ["TensorFlow", "Keras", "CNN", "DenseNet"] },
    { id: 3, category: "Cloud & DevOps", items: ["AWS", "Docker", "Jenkins", "Kubernetes"] },
  ],
  projects: [
    {
      id: 1,
      title: "Online Voting Platform",
      desc: "Secure voting system supporting 550+ users with AWS deployment and real-time vote tracking.",
      tech: ["HTML", "CSS", "JavaScript", "MySQL", "AWS"],
      url: "",
    },
    {
      id: 2,
      title: "Tomato Leaf Disease Classification",
      desc: "Deep learning model using CNN and DenseNet with 92.01% classification accuracy on 16K+ images.",
      tech: ["Python", "TensorFlow", "Keras", "NumPy"],
      url: "",
    },
  ],
  education: [
    {
      id: 1,
      degree: "B.Tech - Information Technology",
      institution: "Vignan's Foundation for Science, Technology and Research",
      year: "2021–2025",
      cgpa: "7.59",
    },
  ],
  certifications: [
    { id: 1, name: "AWS Cloud Practitioner", issuer: "Amazon Web Services", year: "2024" },
  ],
  contact: {
    email: "thotasravankumar88@gmail.com",
    phone: "+91 9849542925",
  },
  // Custom sections: user-defined extra sections
  customSections: [],
};

/* ── localStorage Persistence ────────────────────────────────────────────── */
function usePortfolioData() {
  const [data, setData] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        // Ensure customSections exists for older saves
        if (!parsed.customSections) parsed.customSections = [];
        return parsed;
      }
    } catch (e) {
      console.warn("Could not load from localStorage:", e);
    }
    return defaultData;
  });

  function save(newData) {
    setData(newData);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newData));
    } catch (e) {
      console.warn("Could not save to localStorage:", e);
      alert("⚠️ Storage quota exceeded. Try removing the profile image (use a URL instead) to free up space.");
    }
  }

  return { data, save };
}

/* ── Navbar ───────────────────────────────────────────────────────────────── */
function Navbar({ isAdmin, onModify, customSections }) {
  const coreLinks = ["Home", "About", "Skills", "Projects", "Education", "Contact"];
  const visibleCustom = (customSections || []).filter((s) => s.visible !== false);
  return (
    <nav className="navbar">
      <div className="logo">Sravan</div>
      <ul className="nav-links">
        {coreLinks.map((l) => (
          <li key={l}>
            <a href={`#${l.toLowerCase()}`}>{l}</a>
          </li>
        ))}
        {visibleCustom.map((s) => (
          <li key={s.id}>
            <a href={`#custom-${s.id}`}>{s.title}</a>
          </li>
        ))}
        <li>
          <button
            className={`modify-btn ${isAdmin ? "admin-active" : ""}`}
            onClick={onModify}
          >
            {isAdmin ? "✦ Admin Mode" : "Modify"}
          </button>
        </li>
      </ul>
    </nav>
  );
}

/* ── Hero ─────────────────────────────────────────────────────────────────── */
function Hero({ data }) {
  const { hero } = data;
  const firstName = hero.name.split(" ")[0];
  const restName = hero.name.split(" ").slice(1).join(" ");

  return (
    <section className="hero" id="home">
      <div className="hero-left">
        {hero.available && (
          <div className="available-badge">● Available for Opportunities</div>
        )}
        <h1>
          {firstName}{" "}
          <span className="gradient-text">{restName}</span>
        </h1>
        <p className="hero-title">{hero.title}</p>
        <p className="hero-bio">{hero.bio}</p>
        <div className="hero-buttons">
          {hero.resumeUrl ? (
            <a href={hero.resumeUrl} target="_blank" rel="noopener noreferrer">
              <button className="btn-primary">↓ Download Resume</button>
            </a>
          ) : (
            <button className="btn-primary">↓ Download Resume</button>
          )}
          {hero.githubUrl ? (
            <a href={hero.githubUrl} target="_blank" rel="noopener noreferrer">
              <button className="btn-secondary">GitHub ↗</button>
            </a>
          ) : (
            <button className="btn-secondary">GitHub</button>
          )}
        </div>
      </div>

      <div className="hero-right">
        <div className="profile-ring">
          <img
            src={
              hero.profileImg ||
              "https://placehold.co/290x290/141728/7c6ff7?text=SK"
            }
            alt="Profile"
            className="profile-img"
          />
        </div>
      </div>
    </section>
  );
}

/* ── About ────────────────────────────────────────────────────────────────── */
function About({ data }) {
  return (
    <section className="section" id="about">
      <h2 className="section-title">About Me</h2>
      <p className="section-sub">Who I am &amp; what drives me</p>
      <div className="about-card glass-card">
        <p>{data.about}</p>
      </div>
    </section>
  );
}

/* ── Skills ───────────────────────────────────────────────────────────────── */
const CAT_COLORS = ["violet", "teal", "pink", "amber"];

function Skills({ data }) {
  return (
    <section className="section section-alt" id="skills">
      <h2 className="section-title">Skills</h2>
      <p className="section-sub">Technologies I work with</p>
      <div className="skills-grid">
        {data.skills.map((g, i) => (
          <div
            key={g.id}
            className={`glass-card skill-card accent-${CAT_COLORS[i % CAT_COLORS.length]}`}
          >
            <h3 className={`skill-cat-title color-${CAT_COLORS[i % CAT_COLORS.length]}`}>
              {g.category}
            </h3>
            <div className="pills">
              {g.items.map((s) => (
                <span key={s} className={`pill pill-${CAT_COLORS[i % CAT_COLORS.length]}`}>
                  {s}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ── Projects ─────────────────────────────────────────────────────────────── */
const PROJECT_ICONS = ["🌐", "🌿", "☁️", "🤖", "📊", "🔬", "🛡️", "⚡"];

function Projects({ data }) {
  return (
    <section className="section" id="projects">
      <h2 className="section-title">Projects</h2>
      <p className="section-sub">Things I&apos;ve built</p>
      <div className="projects-grid">
        {data.projects.map((p, i) => (
          <div key={p.id} className="project-card glass-card">
            <div className="project-icon">{PROJECT_ICONS[i % PROJECT_ICONS.length]}</div>
            <h3 className="project-title">{p.title}</h3>
            <p className="project-desc">{p.desc}</p>
            <div className="pills">
              {p.tech.map((t) => (
                <span key={t} className="pill pill-teal">{t}</span>
              ))}
            </div>
            {p.url && (
              <a href={p.url} target="_blank" rel="noopener noreferrer" className="project-link">
                View Project ↗
              </a>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

/* ── Education ────────────────────────────────────────────────────────────── */
function Education({ data }) {
  return (
    <section className="section section-alt" id="education">
      <h2 className="section-title">Education</h2>
      <p className="section-sub">My academic background</p>

      <div className="edu-list">
        {data.education.map((e) => (
          <div key={e.id} className="glass-card edu-card">
            <div className="edu-icon">🎓</div>
            <div className="edu-info">
              <h3>{e.degree}</h3>
              <p className="edu-inst">{e.institution}</p>
              <div className="pills">
                {e.year && <span className="pill pill-muted">{e.year}</span>}
                {e.cgpa && <span className="pill pill-amber">CGPA: {e.cgpa}</span>}
              </div>
            </div>
          </div>
        ))}
      </div>

      {data.certifications.length > 0 && (
        <>
          <h3 className="cert-heading">Certifications</h3>
          <div className="cert-grid">
            {data.certifications.map((c) => (
              <div key={c.id} className="glass-card cert-card">
                <div className="cert-icon">🏅</div>
                <h4>{c.name}</h4>
                <p className="cert-meta">{c.issuer} · {c.year}</p>
              </div>
            ))}
          </div>
        </>
      )}
    </section>
  );
}

/* ── Custom Section Renderer ──────────────────────────────────────────────── */
function CustomSection({ section, index }) {
  if (section.visible === false) return null;

  const isAlt = index % 2 === 0;

  return (
    <section
      className={`custom-section ${isAlt ? "section-alt" : ""}`}
      id={`custom-${section.id}`}
    >
      <h2 className="section-title">{section.title}</h2>
      {section.subtitle && (
        <p className="section-sub">{section.subtitle}</p>
      )}

      <div className="custom-section-content">
        {/* Layout: text */}
        {section.layout === "text" && (
          <div className="about-card glass-card">
            <p className="custom-section-text">{section.body}</p>
          </div>
        )}

        {/* Layout: cards — items as a grid of cards */}
        {section.layout === "cards" && (
          <div className="custom-items-grid">
            {(section.items || []).map((item) => (
              <div key={item.id} className="glass-card custom-item-card">
                {item.icon && (
                  <div className="project-icon">{item.icon}</div>
                )}
                <div className="custom-item-title">{item.title}</div>
                <div className="custom-item-desc">{item.desc}</div>
                {item.link && (
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link"
                  >
                    View ↗
                  </a>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Layout: pills — items displayed as pill tags */}
        {section.layout === "pills" && (
          <div className="glass-card" style={{ maxWidth: 780, margin: "0 auto" }}>
            {section.body && (
              <p className="custom-section-text" style={{ marginBottom: 20 }}>{section.body}</p>
            )}
            <div className="pills">
              {(section.items || []).map((item) => (
                <span key={item.id} className="pill pill-violet">{item.title}</span>
              ))}
            </div>
          </div>
        )}

        {/* Layout: list — numbered/bulleted items */}
        {section.layout === "list" && (
          <div className="about-card glass-card" style={{ maxWidth: 780 }}>
            {section.body && (
              <p className="custom-section-text" style={{ marginBottom: 20 }}>{section.body}</p>
            )}
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {(section.items || []).map((item, idx) => (
                <div key={item.id} style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
                  <span style={{
                    minWidth: 28, height: 28, borderRadius: "50%",
                    background: "rgba(124,111,247,0.15)", border: "1px solid rgba(124,111,247,0.3)",
                    color: "var(--violet)", fontWeight: 700, fontSize: 13,
                    display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
                    marginTop: 2
                  }}>
                    {idx + 1}
                  </span>
                  <div>
                    {item.title && (
                      <div className="custom-item-title">{item.title}</div>
                    )}
                    {item.desc && (
                      <div className="custom-item-desc">{item.desc}</div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

/* ── Contact ──────────────────────────────────────────────────────────────── */
function Contact({ data }) {
  const { contact, hero } = data;
  return (
    <section className="section" id="contact">
      <h2 className="section-title">Contact</h2>
      <p className="section-sub">Let&apos;s build something together</p>
      <div className="contact-card glass-card">
        <p>✉️ {contact.email}</p>
        <p>📞 {contact.phone}</p>
        <div className="contact-buttons">
          {hero.linkedinUrl ? (
            <a href={hero.linkedinUrl} target="_blank" rel="noopener noreferrer">
              <button className="btn-primary">LinkedIn ↗</button>
            </a>
          ) : (
            <button className="btn-primary">LinkedIn</button>
          )}
          {hero.githubUrl ? (
            <a href={hero.githubUrl} target="_blank" rel="noopener noreferrer">
              <button className="btn-secondary">GitHub ↗</button>
            </a>
          ) : (
            <button className="btn-secondary">GitHub</button>
          )}
        </div>
      </div>
    </section>
  );
}

/* ── Login Modal ──────────────────────────────────────────────────────────── */
function LoginModal({ onSuccess, onClose }) {
  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");
  const [err, setErr] = useState("");

  function attempt() {
    if (user === ADMIN_USER && pass === ADMIN_PASS) onSuccess();
    else setErr("Invalid credentials. Try again.");
  }

  return (
    <div className="modal-overlay">
      <div className="modal-box glass-card">
        <button className="modal-close" onClick={onClose}>×</button>
        <h2>Admin Login</h2>
        <p className="modal-sub">Enter credentials to modify portfolio</p>
        <input
          className="admin-input"
          placeholder="Username"
          value={user}
          onChange={(e) => setUser(e.target.value)}
        />
        <input
          className="admin-input"
          placeholder="Password"
          type="password"
          value={pass}
          onChange={(e) => setPass(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && attempt()}
        />
        {err && <p className="input-error">{err}</p>}
        <button className="btn-primary btn-full" onClick={attempt}>
          Login
        </button>
      </div>
    </div>
  );
}

/* ── Admin Panel ──────────────────────────────────────────────────────────── */
function AdminPanel({ data, onSave, onClose }) {
  const [d, setD] = useState(JSON.parse(JSON.stringify(data)));
  const [tab, setTab] = useState("hero");
  const [msg, setMsg] = useState("");
  const imgRef = useRef();

  function save() {
    onSave(d);
    setMsg("✓ Saved!");
    setTimeout(() => setMsg(""), 2500);
  }

  function setHero(k, v) { setD((p) => ({ ...p, hero: { ...p.hero, [k]: v } })); }
  function setContact(k, v) { setD((p) => ({ ...p, contact: { ...p.contact, [k]: v } })); }

  function handleImg(e) {
    const file = e.target.files[0];
    if (!file) return;
    // Warn if file is large (base64 will be ~1.3x larger)
    if (file.size > 500 * 1024) {
      alert("⚠️ Large image detected. Consider using an image URL instead (paste in the URL field below) to avoid storage limits.");
    }
    const reader = new FileReader();
    reader.onload = (ev) => setHero("profileImg", ev.target.result);
    reader.readAsDataURL(file);
  }

  // Skills
  function addSkillGroup() {
    setD((p) => ({ ...p, skills: [...p.skills, { id: Date.now(), category: "New Category", items: [] }] }));
  }
  function removeSkillGroup(id) { setD((p) => ({ ...p, skills: p.skills.filter((s) => s.id !== id) })); }
  function updateSkillGroup(id, k, v) {
    setD((p) => ({ ...p, skills: p.skills.map((s) => (s.id === id ? { ...s, [k]: v } : s)) }));
  }

  // Projects
  function addProject() {
    setD((p) => ({ ...p, projects: [...p.projects, { id: Date.now(), title: "", desc: "", tech: [], url: "" }] }));
  }
  function removeProject(id) { setD((p) => ({ ...p, projects: p.projects.filter((x) => x.id !== id) })); }
  function updateProject(id, k, v) {
    setD((p) => ({ ...p, projects: p.projects.map((x) => (x.id === id ? { ...x, [k]: v } : x)) }));
  }

  // Education
  function addEducation() {
    setD((p) => ({ ...p, education: [...p.education, { id: Date.now(), degree: "", institution: "", year: "", cgpa: "" }] }));
  }
  function removeEducation(id) { setD((p) => ({ ...p, education: p.education.filter((x) => x.id !== id) })); }
  function updateEducation(id, k, v) {
    setD((p) => ({ ...p, education: p.education.map((x) => (x.id === id ? { ...x, [k]: v } : x)) }));
  }

  // Certifications
  function addCert() {
    setD((p) => ({ ...p, certifications: [...p.certifications, { id: Date.now(), name: "", issuer: "", year: "" }] }));
  }
  function removeCert(id) { setD((p) => ({ ...p, certifications: p.certifications.filter((x) => x.id !== id) })); }
  function updateCert(id, k, v) {
    setD((p) => ({ ...p, certifications: p.certifications.map((x) => (x.id === id ? { ...x, [k]: v } : x)) }));
  }

  // ── Custom Sections ────────────────────────────────────────────────────────
  function addCustomSection() {
    const newSection = {
      id: Date.now(),
      title: "New Section",
      subtitle: "",
      layout: "text", // "text" | "cards" | "pills" | "list"
      body: "",
      items: [],
      visible: true,
    };
    setD((p) => ({ ...p, customSections: [...(p.customSections || []), newSection] }));
  }

  function removeCustomSection(id) {
    setD((p) => ({ ...p, customSections: p.customSections.filter((s) => s.id !== id) }));
  }

  function updateCustomSection(id, k, v) {
    setD((p) => ({
      ...p,
      customSections: p.customSections.map((s) => (s.id === id ? { ...s, [k]: v } : s)),
    }));
  }

  function toggleCustomSectionVisibility(id) {
    setD((p) => ({
      ...p,
      customSections: p.customSections.map((s) =>
        s.id === id ? { ...s, visible: !s.visible } : s
      ),
    }));
  }

  function moveCustomSection(id, dir) {
    setD((p) => {
      const arr = [...p.customSections];
      const idx = arr.findIndex((s) => s.id === id);
      const target = idx + dir;
      if (target < 0 || target >= arr.length) return p;
      [arr[idx], arr[target]] = [arr[target], arr[idx]];
      return { ...p, customSections: arr };
    });
  }

  // Custom section items
  function addCustomItem(sectionId) {
    const newItem = { id: Date.now(), icon: "", title: "", desc: "", link: "" };
    setD((p) => ({
      ...p,
      customSections: p.customSections.map((s) =>
        s.id === sectionId ? { ...s, items: [...(s.items || []), newItem] } : s
      ),
    }));
  }

  function removeCustomItem(sectionId, itemId) {
    setD((p) => ({
      ...p,
      customSections: p.customSections.map((s) =>
        s.id === sectionId
          ? { ...s, items: s.items.filter((i) => i.id !== itemId) }
          : s
      ),
    }));
  }

  function updateCustomItem(sectionId, itemId, k, v) {
    setD((p) => ({
      ...p,
      customSections: p.customSections.map((s) =>
        s.id === sectionId
          ? {
              ...s,
              items: s.items.map((i) => (i.id === itemId ? { ...i, [k]: v } : i)),
            }
          : s
      ),
    }));
  }

  const CORE_TABS = ["hero", "about", "skills", "projects", "education", "certifications", "contact"];

  return (
    <div className="admin-overlay">
      {/* Sidebar */}
      <aside className="admin-sidebar">
        <div className="admin-brand">✦ Admin</div>

        <div className="sidebar-section-label">Core Sections</div>
        {CORE_TABS.map((t) => (
          <button
            key={t}
            className={`sidebar-tab ${tab === t ? "active" : ""}`}
            onClick={() => setTab(t)}
          >
            {t.charAt(0).toUpperCase() + t.slice(1)}
          </button>
        ))}

        <div className="sidebar-section-label">Custom Sections</div>
        {(d.customSections || []).map((s) => (
          <button
            key={s.id}
            className={`sidebar-tab ${tab === `custom-${s.id}` ? "active" : ""}`}
            onClick={() => setTab(`custom-${s.id}`)}
            style={{ opacity: s.visible === false ? 0.5 : 1 }}
          >
            {s.title || "Untitled"}
          </button>
        ))}
        <button
          className="sidebar-tab"
          onClick={() => { addCustomSection(); }}
          style={{ color: "var(--teal)", borderLeftColor: "transparent" }}
        >
          + New Section
        </button>

        <div style={{ flex: 1 }} />
        <button className="sidebar-exit" onClick={onClose}>← Exit Panel</button>
      </aside>

      {/* Main */}
      <div className="admin-main">
        <div className="admin-topbar">
          <h2 className="admin-tab-title">
            {tab.startsWith("custom-")
              ? (d.customSections || []).find((s) => `custom-${s.id}` === tab)?.title || "Custom Section"
              : tab.charAt(0).toUpperCase() + tab.slice(1)}
          </h2>
          <div className="admin-topbar-right">
            {msg && <span className="save-msg">{msg}</span>}
            <button className="btn-primary" onClick={save}>Save Changes</button>
          </div>
        </div>

        <div className="admin-content">

          {/* ── HERO TAB ── */}
          {tab === "hero" && (
            <div className="admin-form">
              <label className="field-label">Full Name</label>
              <input className="admin-input" value={d.hero.name} onChange={(e) => setHero("name", e.target.value)} placeholder="Full Name" />

              <label className="field-label">Title / Role</label>
              <input className="admin-input" value={d.hero.title} onChange={(e) => setHero("title", e.target.value)} placeholder="e.g. ML Engineer | Full Stack Dev" />

              <label className="field-label">Bio</label>
              <textarea className="admin-input admin-textarea" value={d.hero.bio} onChange={(e) => setHero("bio", e.target.value)} placeholder="Short bio..." />

              <label className="field-label">Resume URL <span style={{ color: "var(--teal)", fontSize: 12 }}>(paste Google Drive / Dropbox link)</span></label>
              <input className="admin-input" value={d.hero.resumeUrl} onChange={(e) => setHero("resumeUrl", e.target.value)} placeholder="https://drive.google.com/..." />

              <label className="field-label">GitHub URL</label>
              <input className="admin-input" value={d.hero.githubUrl} onChange={(e) => setHero("githubUrl", e.target.value)} placeholder="https://github.com/..." />

              <label className="field-label">LinkedIn URL</label>
              <input className="admin-input" value={d.hero.linkedinUrl} onChange={(e) => setHero("linkedinUrl", e.target.value)} placeholder="https://linkedin.com/in/..." />

              <label className="field-label">
                Profile Picture URL <span style={{ color: "var(--teal)", fontSize: 12 }}>(recommended — paste an image URL)</span>
              </label>
              <input
                className="admin-input"
                value={d.hero.profileImg && !d.hero.profileImg.startsWith("data:") ? d.hero.profileImg : ""}
                onChange={(e) => setHero("profileImg", e.target.value)}
                placeholder="https://i.imgur.com/yourphoto.jpg"
              />

              <label className="field-label">Or upload a photo <span style={{ color: "var(--pink)", fontSize: 12 }}>(⚠️ large images may hit storage limits)</span></label>
              <div className="photo-upload-row">
                <img
                  src={d.hero.profileImg || "https://placehold.co/80x80/141728/7c6ff7?text=SK"}
                  alt="Preview"
                  className="photo-preview"
                />
                <div>
                  <input ref={imgRef} type="file" accept="image/*" style={{ display: "none" }} onChange={handleImg} />
                  <button className="btn-secondary" onClick={() => imgRef.current.click()}>Upload Photo</button>
                  {d.hero.profileImg && d.hero.profileImg.startsWith("data:") && (
                    <button
                      className="remove-btn"
                      style={{ marginLeft: 10, fontSize: 13 }}
                      onClick={() => setHero("profileImg", "")}
                    >
                      Remove
                    </button>
                  )}
                  <p className="upload-hint">JPG, PNG, WEBP · Use URL field above for best results</p>
                </div>
              </div>

              <label className="checkbox-label">
                <input
                  type="checkbox"
                  checked={d.hero.available}
                  onChange={(e) => setHero("available", e.target.checked)}
                  className="admin-checkbox"
                />
                Show "Available for Opportunities" badge
              </label>
            </div>
          )}

          {/* ── ABOUT TAB ── */}
          {tab === "about" && (
            <div className="admin-form">
              <label className="field-label">About Me Text</label>
              <textarea
                className="admin-input admin-textarea"
                style={{ minHeight: 160 }}
                value={d.about}
                onChange={(e) => setD((p) => ({ ...p, about: e.target.value }))}
                placeholder="Write about yourself..."
              />
            </div>
          )}

          {/* ── SKILLS TAB ── */}
          {tab === "skills" && (
            <div className="admin-form">
              {d.skills.map((g) => (
                <div key={g.id} className="admin-card">
                  <div className="admin-card-header">
                    <input
                      className="admin-input inline-title-input"
                      value={g.category}
                      onChange={(e) => updateSkillGroup(g.id, "category", e.target.value)}
                      placeholder="Category name"
                    />
                    <button className="remove-btn" onClick={() => removeSkillGroup(g.id)}>×</button>
                  </div>
                  <label className="field-label">Skills (comma-separated)</label>
                  <input
                    className="admin-input"
                    value={g.items.join(", ")}
                    onChange={(e) =>
                      updateSkillGroup(g.id, "items", e.target.value.split(",").map((s) => s.trim()).filter(Boolean))
                    }
                    placeholder="Python, JavaScript, SQL"
                  />
                </div>
              ))}
              <button className="btn-secondary add-btn" onClick={addSkillGroup}>+ Add Skill Category</button>
            </div>
          )}

          {/* ── PROJECTS TAB ── */}
          {tab === "projects" && (
            <div className="admin-form">
              {d.projects.map((p) => (
                <div key={p.id} className="admin-card">
                  <div className="admin-card-header">
                    <span className="admin-card-label">Project</span>
                    <button className="remove-btn" onClick={() => removeProject(p.id)}>×</button>
                  </div>
                  <input className="admin-input" value={p.title} onChange={(e) => updateProject(p.id, "title", e.target.value)} placeholder="Project title" />
                  <textarea className="admin-input admin-textarea" value={p.desc} onChange={(e) => updateProject(p.id, "desc", e.target.value)} placeholder="Project description..." />
                  <label className="field-label">Tech Stack (comma-separated)</label>
                  <input
                    className="admin-input"
                    value={p.tech.join(", ")}
                    onChange={(e) =>
                      updateProject(p.id, "tech", e.target.value.split(",").map((s) => s.trim()).filter(Boolean))
                    }
                    placeholder="React, Node.js, AWS"
                  />
                  <input className="admin-input" value={p.url} onChange={(e) => updateProject(p.id, "url", e.target.value)} placeholder="Project URL (optional)" />
                </div>
              ))}
              <button className="btn-secondary add-btn" onClick={addProject}>+ Add Project</button>
            </div>
          )}

          {/* ── EDUCATION TAB ── */}
          {tab === "education" && (
            <div className="admin-form">
              {d.education.map((e) => (
                <div key={e.id} className="admin-card">
                  <div className="admin-card-header">
                    <span className="admin-card-label">Education Entry</span>
                    <button className="remove-btn" onClick={() => removeEducation(e.id)}>×</button>
                  </div>
                  <input className="admin-input" value={e.degree} onChange={(ev) => updateEducation(e.id, "degree", ev.target.value)} placeholder="Degree / Course" />
                  <input className="admin-input" value={e.institution} onChange={(ev) => updateEducation(e.id, "institution", ev.target.value)} placeholder="Institution name" />
                  <input className="admin-input" value={e.year} onChange={(ev) => updateEducation(e.id, "year", ev.target.value)} placeholder="Year (e.g. 2021–2025)" />
                  <input className="admin-input" value={e.cgpa} onChange={(ev) => updateEducation(e.id, "cgpa", ev.target.value)} placeholder="CGPA / Grade (optional)" />
                </div>
              ))}
              <button className="btn-secondary add-btn" onClick={addEducation}>+ Add Education</button>
            </div>
          )}

          {/* ── CERTIFICATIONS TAB ── */}
          {tab === "certifications" && (
            <div className="admin-form">
              {d.certifications.map((c) => (
                <div key={c.id} className="admin-card">
                  <div className="admin-card-header">
                    <span className="admin-card-label" style={{ color: "#f07bca" }}>Certification</span>
                    <button className="remove-btn" onClick={() => removeCert(c.id)}>×</button>
                  </div>
                  <input className="admin-input" value={c.name} onChange={(e) => updateCert(c.id, "name", e.target.value)} placeholder="Certification name" />
                  <input className="admin-input" value={c.issuer} onChange={(e) => updateCert(c.id, "issuer", e.target.value)} placeholder="Issuing organization" />
                  <input className="admin-input" value={c.year} onChange={(e) => updateCert(c.id, "year", e.target.value)} placeholder="Year" />
                </div>
              ))}
              <button className="btn-secondary add-btn" onClick={addCert}>+ Add Certification</button>
            </div>
          )}

          {/* ── CONTACT TAB ── */}
          {tab === "contact" && (
            <div className="admin-form">
              <label className="field-label">Email</label>
              <input className="admin-input" type="email" value={d.contact.email} onChange={(e) => setContact("email", e.target.value)} placeholder="email@example.com" />
              <label className="field-label">Phone</label>
              <input className="admin-input" value={d.contact.phone} onChange={(e) => setContact("phone", e.target.value)} placeholder="+91 ..." />
            </div>
          )}

          {/* ── CUSTOM SECTION TABS ── */}
          {tab.startsWith("custom-") && (() => {
            const sectionId = parseInt(tab.replace("custom-", ""));
            const section = (d.customSections || []).find((s) => s.id === sectionId);
            if (!section) return <p style={{ color: "var(--muted)" }}>Section not found.</p>;
            const idx = d.customSections.findIndex((s) => s.id === sectionId);

            return (
              <div className="admin-form">
                {/* Controls row */}
                <div style={{ display: "flex", gap: 10, alignItems: "center", marginBottom: 20, flexWrap: "wrap" }}>
                  <div className="reorder-btns">
                    <button
                      className="reorder-btn"
                      onClick={() => moveCustomSection(sectionId, -1)}
                      disabled={idx === 0}
                      title="Move up"
                    >↑</button>
                    <button
                      className="reorder-btn"
                      onClick={() => moveCustomSection(sectionId, 1)}
                      disabled={idx === (d.customSections.length - 1)}
                      title="Move down"
                    >↓</button>
                  </div>
                  <button
                    className="toggle-vis-btn"
                    onClick={() => toggleCustomSectionVisibility(sectionId)}
                  >
                    {section.visible !== false ? "👁 Visible" : "🙈 Hidden"}
                  </button>
                  <button
                    className="remove-btn"
                    style={{ marginLeft: "auto", fontSize: 14, padding: "4px 12px", border: "1px solid rgba(240,123,202,0.3)", borderRadius: 8 }}
                    onClick={() => {
                      if (window.confirm("Delete this section?")) {
                        removeCustomSection(sectionId);
                        setTab("hero");
                      }
                    }}
                  >
                    🗑 Delete Section
                  </button>
                </div>

                <label className="field-label">Section Title</label>
                <input
                  className="admin-input"
                  value={section.title}
                  onChange={(e) => updateCustomSection(sectionId, "title", e.target.value)}
                  placeholder="e.g. Experience, Achievements, Hobbies..."
                />

                <label className="field-label">Subtitle (optional)</label>
                <input
                  className="admin-input"
                  value={section.subtitle || ""}
                  onChange={(e) => updateCustomSection(sectionId, "subtitle", e.target.value)}
                  placeholder="Short description below title"
                />

                <label className="field-label">Layout Style</label>
                <select
                  className="admin-select"
                  value={section.layout}
                  onChange={(e) => updateCustomSection(sectionId, "layout", e.target.value)}
                >
                  <option value="text">📄 Text — plain text / paragraph</option>
                  <option value="cards">🃏 Cards — grid of cards with icon + title + description</option>
                  <option value="pills">💊 Pills — tag cloud of items</option>
                  <option value="list">📋 List — numbered list of items</option>
                </select>

                {/* Body text field for text/pills/list layouts */}
                {(section.layout === "text" || section.layout === "pills" || section.layout === "list") && (
                  <>
                    <label className="field-label">
                      {section.layout === "text" ? "Content" : "Intro Text (optional)"}
                    </label>
                    <textarea
                      className="admin-input admin-textarea"
                      style={{ minHeight: section.layout === "text" ? 180 : 80 }}
                      value={section.body || ""}
                      onChange={(e) => updateCustomSection(sectionId, "body", e.target.value)}
                      placeholder={section.layout === "text" ? "Write the section content..." : "Optional intro paragraph..."}
                    />
                  </>
                )}

                {/* Items for cards / pills / list */}
                {(section.layout === "cards" || section.layout === "pills" || section.layout === "list") && (
                  <>
                    <label className="field-label" style={{ marginTop: 8 }}>Items</label>
                    {(section.items || []).map((item) => (
                      <div key={item.id} className="admin-card" style={{ marginBottom: 12 }}>
                        <div className="admin-card-header" style={{ marginBottom: 10 }}>
                          <span className="admin-card-label" style={{ fontSize: 13 }}>Item</span>
                          <button className="remove-btn" onClick={() => removeCustomItem(sectionId, item.id)}>×</button>
                        </div>
                        {section.layout === "cards" && (
                          <input
                            className="admin-input"
                            value={item.icon || ""}
                            onChange={(e) => updateCustomItem(sectionId, item.id, "icon", e.target.value)}
                            placeholder="Emoji icon (e.g. 🚀)"
                            style={{ marginBottom: 8 }}
                          />
                        )}
                        <input
                          className="admin-input"
                          value={item.title}
                          onChange={(e) => updateCustomItem(sectionId, item.id, "title", e.target.value)}
                          placeholder={section.layout === "pills" ? "Tag name" : "Item title"}
                        />
                        {section.layout !== "pills" && (
                          <textarea
                            className="admin-input admin-textarea"
                            style={{ minHeight: 70 }}
                            value={item.desc || ""}
                            onChange={(e) => updateCustomItem(sectionId, item.id, "desc", e.target.value)}
                            placeholder="Description (optional)"
                          />
                        )}
                        {section.layout === "cards" && (
                          <input
                            className="admin-input"
                            value={item.link || ""}
                            onChange={(e) => updateCustomItem(sectionId, item.id, "link", e.target.value)}
                            placeholder="Link URL (optional)"
                          />
                        )}
                      </div>
                    ))}
                    <button className="btn-secondary add-btn" onClick={() => addCustomItem(sectionId)}>
                      + Add Item
                    </button>
                  </>
                )}
              </div>
            );
          })()}

        </div>
      </div>
    </div>
  );
}

/* ── App Root ─────────────────────────────────────────────────────────────── */
export default function App() {
  const { data, save } = usePortfolioData();
  const [showLogin, setShowLogin] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [showPanel, setShowPanel] = useState(false);

  function handleModifyClick() {
    if (isAdmin) setShowPanel(true);
    else setShowLogin(true);
  }

  const visibleCustomSections = (data.customSections || []).filter((s) => s.visible !== false);

  return (
    <div className="portfolio">
      <Navbar isAdmin={isAdmin} onModify={handleModifyClick} customSections={data.customSections} />
      <Hero data={data} />
      <About data={data} />
      <Skills data={data} />
      <Projects data={data} />
      <Education data={data} />
      {visibleCustomSections.map((s, i) => (
        <CustomSection key={s.id} section={s} index={i} />
      ))}
      <Contact data={data} />
      <footer className="footer">Built with ♥ by Sravan Kumar</footer>

      {showLogin && (
        <LoginModal
          onSuccess={() => {
            setIsAdmin(true);
            setShowLogin(false);
            setShowPanel(true);
          }}
          onClose={() => setShowLogin(false)}
        />
      )}

      {showPanel && isAdmin && (
        <AdminPanel
          data={data}
          onSave={(d) => save(d)}
          onClose={() => setShowPanel(false)}
        />
      )}
    </div>
  );
}
