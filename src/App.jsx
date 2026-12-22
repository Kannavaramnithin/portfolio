import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowDown, ArrowUp, ArrowUpRight, Github, Linkedin, Mail,
  Menu, Moon, Sun, Download, Radio, Cpu, Landmark,
  BrainCircuit, Clapperboard, CheckCircle2, Award,
} from "lucide-react";
import Reveal from "./components/Reveal";
import TypingTitle from "./components/TypingTitle";
import PortraitFrame from "./components/PortraitFrame";
import { skills, projects, certifications } from "./data/portfolioData";

const navItems = [
  ["Home", "home"], ["About", "about"], ["Skills", "skills"],
  ["Projects", "projects"], ["Achievements", "achievements"],
  ["Education", "education"], ["Contact", "contact"],
];

const projectIllustrations = ["li-fi", "ecosort", "nexabank", "finbot", "reels"];

const projectIcons = [Radio, Cpu, Landmark, BrainCircuit, Clapperboard];

function SectionHeading({ eyebrow, title, accent }) {
  return (
    <Reveal className="section-heading">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title} <span>{accent}</span></h2>
    </Reveal>
  );
}

export default function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem("theme") || "dark");
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [filter, setFilter] = useState("All");
  const [showTop, setShowTop] = useState(false);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [formError, setFormError] = useState("");
  const [formSent, setFormSent] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("theme", theme);
  }, [theme]);

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 850);
    const onScroll = () => setShowTop(window.scrollY > 700);
    const onPointerMove = (event) => {
      document.documentElement.style.setProperty("--pointer-x", `${event.clientX}px`);
      document.documentElement.style.setProperty("--pointer-y", `${event.clientY}px`);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, []);

  useEffect(() => {
    const sections = navItems.map(([, id]) => document.getElementById(id)).filter(Boolean);
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActiveSection(visible.target.id);
    }, { rootMargin: "-20% 0px -55%", threshold: [0.05, 0.2, 0.45] });
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const filters = ["All", ...new Set(projects.map((project) => project.category))];
  const filteredProjects = useMemo(
    () => filter === "All" ? projects : projects.filter((project) => project.category === filter),
    [filter]
  );

  const closeMenu = () => setMenuOpen(false);
  const submitContact = (event) => {
    event.preventDefault();
    setFormSent(false);
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setFormError("Please complete all fields.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setFormError("Please enter a valid email address.");
      return;
    }
    setFormError("");
    setFormSent(true);
    setForm({ name: "", email: "", message: "" });
  };

  if (loading) {
    return (
      <div className="loader" role="status" aria-label="Loading portfolio">
        <div className="loader-mark">KN<span>.</span></div>
        <div className="loader-line"><motion.div initial={{ width: 0 }} animate={{ width: "100%" }} transition={{ duration: .7 }} /></div>
      </div>
    );
  }

  return (
    <div className="app-shell">
      <div className="background-grid" aria-hidden="true" />
      <div className="pointer-glow" aria-hidden="true" />
      <div className="aurora aurora-one" aria-hidden="true" />
      <div className="aurora aurora-two" aria-hidden="true" />
      <nav className="top-nav" aria-label="Primary navigation">
        <a className="brand" href="#home" onClick={closeMenu}>KN<span>.</span></a>
        <button className="menu-toggle" type="button" onClick={() => setMenuOpen((open) => !open)} aria-expanded={menuOpen} aria-label="Toggle navigation">
          <Menu size={21} />
        </button>
        <div className={`nav-links ${menuOpen ? "open" : ""}`}>
          {navItems.map(([label, id]) => (
            <a className={activeSection === id ? "active" : ""} key={id} href={`#${id}`} onClick={closeMenu}>{label}</a>
          ))}
        </div>
        <button className="theme-toggle" type="button" onClick={() => setTheme(theme === "dark" ? "light" : "dark")} aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}>
          {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
        </button>
      </nav>
      <div className="tech-ticker" aria-hidden="true">
        <div>
          <span>Python</span><i>✦</i><span>React.js</span><i>✦</i><span>Machine Learning</span><i>✦</i><span>Deep Learning</span><i>✦</i><span>TensorFlow</span><i>✦</i><span>Full-Stack</span><i>✦</i>
          <span>Python</span><i>✦</i><span>React.js</span><i>✦</i><span>Machine Learning</span><i>✦</i><span>Deep Learning</span><i>✦</i><span>TensorFlow</span><i>✦</i><span>Full-Stack</span><i>✦</i>
        </div>
      </div>

      <main>
        <section className="hero section-wrap" id="home">
          <Reveal className="hero-copy">
            <p className="status-pill"><i /> Open to opportunities</p>
            <h1>Hi, I'm <span>K. Nithin.</span></h1>
            <TypingTitle titles={["AI Engineer", "ML Enthusiast", "Full-Stack Developer"]} />
            <p className="hero-intro">I am an aspiring AI Engineer passionate about Artificial Intelligence, Machine Learning, Deep Learning, and Full-Stack Development. I enjoy transforming innovative ideas into practical technology solutions.</p>
            <div className="hero-actions">
              <a className="button primary" href="#projects">Explore Projects <ArrowDown size={17} /></a>
              <a className="button secondary" href={`${import.meta.env.BASE_URL}K-Nithin-Resume.txt`} download><Download size={17} /> Download Resume</a>
            </div>
            <div className="socials">
              <a href="https://github.com/" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={20} /></a>
              <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={20} /></a>
              <a href="mailto:?subject=Portfolio%20contact" aria-label="Email"><Mail size={20} /></a>
            </div>
          </Reveal>
          <Reveal className="hero-visual" delay={0.12}>
            <PortraitFrame />
          </Reveal>
        </section>

        <section className="content-section section-wrap" id="about">
          <SectionHeading eyebrow="01 / ABOUT" title="Curiosity meets" accent="engineering." />
          <Reveal className="about-layout">
            <p className="about-lead">I’m a B.Tech student at Amrita Vishwa Vidyapeetham, Amaravati, interested in AI, ML, software development and emerging technologies.</p>
            <div className="about-copy">
              <p>I approach problems with curiosity, structured thinking and a continuous-learning mindset. My goal is to build technology that is useful, responsible and human-centered.</p>
              <div className="value-row">
                <span>Problem solving</span><span>Continuous learning</span><span>Applied innovation</span>
              </div>
              <div className="quick-stats">
                <div><strong>B.Tech</strong><span>AI & CSE</span></div>
                <div><strong>5+</strong><span>Built projects</span></div>
                <div><strong>R1</strong><span>Adobe Hackathon</span></div>
              </div>
            </div>
          </Reveal>
        </section>

        <section className="content-section section-wrap" id="skills">
          <SectionHeading eyebrow="02 / TECHNICAL SKILLS" title="Technology in" accent="my toolkit." />
          <div className="skills-grid">
            {skills.map((group, index) => (
              <Reveal key={group.category} delay={index * .05}>
                <article className="skill-category">
                  <span className="skill-number">0{index + 1}</span>
                  <h3>{group.category}</h3>
                  <div>{group.items.map((item) => <span className="skill-badge" key={item}>{item}</span>)}</div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="content-section section-wrap" id="projects">
          <SectionHeading eyebrow="03 / FEATURED PROJECTS" title="Selected" accent="work." />
          <Reveal className="project-filters">
            {filters.map((item) => (
              <button className={filter === item ? "active" : ""} type="button" key={item} onClick={() => setFilter(item)}>{item}</button>
            ))}
          </Reveal>
          <motion.div layout className="projects-grid">
            {filteredProjects.map((project) => {
              const projectIndex = projects.indexOf(project);
              const ProjectIcon = projectIcons[projectIndex];
              return (
              <motion.article layout initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className={`project-card project-accent-${projectIndex}${filter === "All" && projectIndex === 0 ? " featured" : ""}`} key={project.title}>
                <div className="project-accent" />
                <div className={`project-image ${projectIllustrations[projects.indexOf(project)]}`}>
                  <div className="project-image-grid" />
                  <div className="project-icon"><ProjectIcon size={25} /></div>
                </div>
                <div className="project-content">
                  <p>{project.category}</p>
                  <h3>{project.title}</h3>
                  <p className="project-description">{project.description}</p>
                  <div className="tag-row">{project.technologies.map((tech) => <span key={tech}>{tech}</span>)}</div>
                  <a className="project-link" href={`https://github.com/search?q=${encodeURIComponent(project.title)}&type=repositories`} target="_blank" rel="noreferrer">
                    GitHub <span className="link-arrow"><ArrowUpRight size={16} /></span>
                  </a>
                </div>
              </motion.article>
              );
            })}
          </motion.div>
        </section>

        <section className="content-section section-wrap" id="achievements">
          <SectionHeading eyebrow="04 / ACHIEVEMENTS" title="Milestones &" accent="recognition." />
          <Reveal className="achievement-card">
            <div className="achievement-meta">
              <Award className="achievement-icon" size={26} />
              <span>2026</span>
            </div>
            <div><p>Adobe University Hackathon</p><h3>Cleared Round 1</h3></div>
            <div className="achievement-badge">Shortlisted</div>
          </Reveal>
          <Reveal className="certifications">
            <h3>Certifications</h3>
            <div className="cert-grid">
              {certifications.map((certificate) => (
                <div className="cert-card" key={certificate}>
                  <CheckCircle2 size={19} />
                  <div><span>{certificate}</span><strong>Verified certificate</strong></div>
                </div>
              ))}
            </div>
          </Reveal>
        </section>

        <section className="content-section section-wrap" id="education">
          <SectionHeading eyebrow="05 / EDUCATION" title="Academic" accent="foundation." />
          <Reveal className="education-card">
            <div className="timeline-node" />
            <div className="education-year">2025—2029</div>
            <div><p>B.Tech — Computer Science and Engineering (Artificial Intelligence)</p><h3>Amrita Vishwa Vidyapeetham</h3><span>Amaravati</span></div>
          </Reveal>
        </section>

        <section className="content-section section-wrap contact-section" id="contact">
          <SectionHeading eyebrow="06 / CONTACT" title="Let’s build" accent="what comes next." />
          <div className="contact-layout">
            <Reveal className="contact-links">
              <p>Have a project, collaboration or opportunity in mind? Let’s connect.</p>
              <a href="mailto:?subject=Portfolio%20contact"><Mail size={18} /> Email <ArrowUpRight size={16} /></a>
              <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer"><Linkedin size={18} /> LinkedIn <ArrowUpRight size={16} /></a>
              <a href="https://github.com/" target="_blank" rel="noreferrer"><Github size={18} /> GitHub <ArrowUpRight size={16} /></a>
            </Reveal>
            <Reveal>
              <form className="contact-form" onSubmit={submitContact} noValidate>
                <label>Name<input value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} /></label>
                <label>Email<input type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} /></label>
                <label>Message<textarea rows="5" value={form.message} onChange={(event) => setForm({ ...form, message: event.target.value })} /></label>
                {formError && <p className="form-error" role="alert">{formError}</p>}
                {formSent && <p className="form-success" role="status">Message ready. Thank you for reaching out.</p>}
                <button className="button primary" type="submit">Send Message <ArrowUpRight size={17} /></button>
              </form>
            </Reveal>
          </div>
        </section>
      </main>

      <footer><a className="brand" href="#home">KN<span>.</span></a><p>© {new Date().getFullYear()} K. Nithin</p></footer>
      {showTop && <button className="back-to-top" type="button" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} aria-label="Back to top"><ArrowUp size={19} /></button>}
    </div>
  );
}
