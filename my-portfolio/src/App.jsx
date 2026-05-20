import { useState } from "react";
import HeroCanvas from "./HeroCanvas";
import useScrollAnimations from "./useScrollAnimations";

const skills = [
  "JavaScript", "TypeScript", "React", "Node.js",
  "Python", "SQL", "REST APIs", "Git", "Docker", "Linux",
];

const projects = [
  {
    title: "Project One",
    description: "A short description of what this project does and why you built it. What problem does it solve?",
    tags: ["React", "Node.js", "PostgreSQL"],
    link: "#",
  },
  {
    title: "Project Two",
    description: "Another project — describe what it does, what you learned, or what made it interesting.",
    tags: ["Python", "FastAPI", "Docker"],
    link: "#",
  },
];

const experience = [
  {
    year: "2024",
    role: "Software Engineer",
    company: "Company Name",
    description: "Brief description of what you worked on, the impact you had, and the technologies you used.",
  },
  {
    year: "2023",
    role: "Intern / Junior Developer",
    company: "Another Company",
    description: "What you built or contributed to. Keep it concise and results-focused.",
  },
];

const styles = {
  root: {
    fontFamily: "'DM Sans', 'Segoe UI', sans-serif",
    color: "#1a1a1a",
    background: "#fafafa",
    minHeight: "100vh",
    padding: "0",
  },
  portfolio: {
    maxWidth: "680px",
    margin: "0 auto",
    padding: "3rem 1.5rem 4rem",
  },
  label: {
    fontFamily: "'DM Mono', 'Courier New', monospace",
    fontSize: "11px",
    letterSpacing: "0.12em",
    textTransform: "uppercase",
    color: "#999",
    marginBottom: "1.2rem",
  },
  divider: {
    borderBottom: "0.5px solid rgba(0,0,0,0.1)",
    paddingBottom: "3rem",
    marginBottom: "2.5rem",
  },
  heroName: {
    fontSize: "48px",
    fontWeight: "300",
    letterSpacing: "-0.03em",
    lineHeight: "1.1",
    marginBottom: "0.5rem",
    color: "#1a1a1a",
  },
  heroNameBold: {
    fontWeight: "500",
  },
  heroRole: {
    fontSize: "16px",
    color: "#6b6b6b",
    fontWeight: "300",
    marginBottom: "1.8rem",
  },
  heroBio: {
    fontSize: "15px",
    lineHeight: "1.8",
    color: "#6b6b6b",
    maxWidth: "480px",
    marginBottom: "2rem",
  },
  linksRow: {
    display: "flex",
    gap: "10px",
    flexWrap: "wrap",
  },
  linkBtn: {
    display: "inline-flex",
    alignItems: "center",
    gap: "6px",
    fontSize: "13px",
    fontFamily: "'DM Mono', 'Courier New', monospace",
    padding: "8px 16px",
    border: "0.5px solid rgba(0,0,0,0.15)",
    borderRadius: "4px",
    color: "#6b6b6b",
    cursor: "pointer",
    background: "transparent",
    textDecoration: "none",
    transition: "all 0.15s",
  },
  section: {
    borderBottom: "0.5px solid rgba(0,0,0,0.1)",
    paddingBottom: "2.5rem",
    marginBottom: "2.5rem",
  },
  skillsGrid: {
    display: "flex",
    flexWrap: "wrap",
    gap: "8px",
  },
  skillTag: {
    fontSize: "13px",
    fontFamily: "'DM Mono', 'Courier New', monospace",
    padding: "5px 12px",
    background: "#f0f0f0",
    color: "#444",
    borderRadius: "3px",
  },
  projectItem: {
    display: "grid",
    gridTemplateColumns: "1fr auto",
    gap: "12px",
    alignItems: "start",
    padding: "1.25rem 0",
    borderBottom: "0.5px solid rgba(0,0,0,0.07)",
  },
  projectTitle: {
    fontSize: "15px",
    fontWeight: "500",
    marginBottom: "4px",
    color: "#1a1a1a",
  },
  projectDesc: {
    fontSize: "14px",
    color: "#6b6b6b",
    lineHeight: "1.6",
    marginBottom: "10px",
  },
  projectTagsRow: {
    display: "flex",
    gap: "6px",
    flexWrap: "wrap",
  },
  projectTag: {
    fontSize: "11px",
    fontFamily: "'DM Mono', 'Courier New', monospace",
    padding: "3px 8px",
    background: "#f0f0f0",
    color: "#666",
    borderRadius: "2px",
  },
  projectLink: {
    fontSize: "16px",
    color: "#bbb",
    textDecoration: "none",
  },
  expItem: {
    display: "grid",
    gridTemplateColumns: "56px 1fr",
    gap: "0 1.5rem",
    marginBottom: "1.75rem",
  },
  expYear: {
    fontFamily: "'DM Mono', 'Courier New', monospace",
    fontSize: "12px",
    color: "#999",
    paddingTop: "2px",
  },
  expRole: {
    fontSize: "15px",
    fontWeight: "500",
    marginBottom: "3px",
    color: "#1a1a1a",
  },
  expCompany: {
    fontSize: "13px",
    color: "#999",
    marginBottom: "6px",
  },
  expDesc: {
    fontSize: "14px",
    color: "#6b6b6b",
    lineHeight: "1.7",
  },
  contactNote: {
    fontSize: "14px",
    color: "#6b6b6b",
    lineHeight: "1.8",
    marginBottom: "1rem",
  },
  contactEmail: {
    fontFamily: "'DM Mono', 'Courier New', monospace",
    fontSize: "15px",
    fontWeight: "500",
    color: "#1a1a1a",
    textDecoration: "none",
  },
};

function LinkButton({ href, children }) {
  const [hovered, setHovered] = useState(false);
  return (
    <a
      href={href || "#"}
      style={{
        ...styles.linkBtn,
        background: hovered ? "#f0f0f0" : "transparent",
        color: hovered ? "#1a1a1a" : "#6b6b6b",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {children}
    </a>
  );
}

export default function Portfolio() {
    useScrollAnimations();
  return (
    
    <div style={styles.root}>
      <div style={styles.portfolio}>

        {/* Hero */}
        <HeroCanvas />
        <div style={styles.divider}>
          <p style={styles.label}>Portfolio — 2026</p>
          <h1 className="hero-name" style={styles.heroName}>
            Ashwin<br />
            <span style={styles.heroNameBold}>Prakash</span>
          </h1>
          <p style={styles.heroRole}>Software Engineer</p>
          <p style={styles.heroBio}>
            I build clean, thoughtful software. Focused on writing code that's
            easy to read, maintain, and scale — from backend systems to
            user-facing products.
          </p>
          <div style={styles.linksRow}>
            <LinkButton href="https://github.com/">GitHub ↗</LinkButton>
            <LinkButton href="https://linkedin.com/">LinkedIn ↗</LinkButton>
            <LinkButton href="#">Resume ↗</LinkButton>
          </div>
        </div>

        {/* Skills */}
        <div className="section" style={styles.section}>
          <p style={styles.label}>Skills</p>
          <div style={styles.skillsGrid}>
            {skills.map((s) => (
              <span key={s} style={styles.skillTag}>{s}</span>
            ))}
          </div>
        </div>

        {/* Projects */}
        <div style={styles.section}>
          <p style={styles.label}>Projects</p>
          {projects.map((p) => (
            <div key={p.title} style={styles.projectItem}>
              <div>
                <p style={styles.projectTitle}>{p.title}</p>
                <p style={styles.projectDesc}>{p.description}</p>
                <div style={styles.projectTagsRow}>
                  {p.tags.map((t) => (
                    <span key={t} style={styles.projectTag}>{t}</span>
                  ))}
                </div>
              </div>
              <a href={p.link} style={styles.projectLink}>↗</a>
            </div>
          ))}
        </div>

        {/* Experience */}
        <div className="section" style={styles.section}>
          <p style={styles.label}>Experience</p>
          {experience.map((e) => (
            <div key={e.role} style={styles.expItem}>
              <span style={styles.expYear}>{e.year}</span>
              <div>
                <p style={styles.expRole}>{e.role}</p>
                <p style={styles.expCompany}>{e.company}</p>
                <p style={styles.expDesc}>{e.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Contact */}
        <div>
          <p style={styles.label}>Contact</p>
          <p style={styles.contactNote}>
            I'm open to new opportunities, collaborations, and interesting
            conversations. Feel free to reach out.
          </p>
          <a href="mailto:ashwin@email.com" style={styles.contactEmail}>
            ashwin@email.com
          </a>
        </div>

      </div>
    </div>
  );
}