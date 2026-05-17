import { useState } from "react";

const styles = {
  root: { fontFamily: "'Inter', sans-serif", background: "#0a0a0a", color: "#e8e8e8", minHeight: "100vh" },
  nav: { display: "flex", justifyContent: "space-between", alignItems: "center", padding: "1.2rem 2rem", borderBottom: "0.5px solid #1e1e1e", position: "sticky", top: 0, background: "#0a0a0a", zIndex: 10 },
  logo: { fontFamily: "'JetBrains Mono', monospace", fontSize: "1rem", color: "#00ff87" },
  logoMuted: { color: "#444" },
  navLinks: { display: "flex", gap: "1.5rem" },
  navLink: { color: "#888", textDecoration: "none", fontSize: "0.85rem", cursor: "pointer" },
  hireBtn: { background: "transparent", border: "0.5px solid #00ff87", color: "#00ff87", padding: "0.4rem 1rem", borderRadius: "6px", fontSize: "0.8rem", cursor: "pointer" },
  hero: { padding: "5rem 2rem 4rem", maxWidth: "760px", margin: "0 auto" },
  badge: { display: "inline-flex", alignItems: "center", gap: "6px", background: "#0d1f12", border: "0.5px solid #00ff8740", color: "#00ff87", fontFamily: "'JetBrains Mono', monospace", fontSize: "0.72rem", padding: "0.3rem 0.8rem", borderRadius: "4px", marginBottom: "1.8rem" },
  dot: { width: "6px", height: "6px", background: "#00ff87", borderRadius: "50%", animation: "blink 1.4s infinite" },
  h1: { fontSize: "2.8rem", fontWeight: 600, lineHeight: 1.15, marginBottom: "1rem", color: "#f0f0f0" },
  accent: { color: "#00ff87", fontFamily: "'JetBrains Mono', monospace", fontSize: "2.4rem", fontStyle: "normal" },
  heroP: { fontSize: "1rem", color: "#888", lineHeight: 1.7, maxWidth: "520px", marginBottom: "2rem" },
  heroActions: { display: "flex", gap: "1rem", flexWrap: "wrap" },
  btnPrimary: { background: "#00ff87", color: "#0a0a0a", border: "none", padding: "0.7rem 1.4rem", borderRadius: "6px", fontWeight: 600, fontSize: "0.9rem", cursor: "pointer" },
  btnGhost: { background: "transparent", border: "0.5px solid #333", color: "#aaa", padding: "0.7rem 1.4rem", borderRadius: "6px", fontSize: "0.9rem", cursor: "pointer" },
  stats: { display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "1px", background: "#1a1a1a", border: "0.5px solid #1a1a1a", borderRadius: "10px", overflow: "hidden", maxWidth: "760px", margin: "3rem auto 0" },
  stat: { background: "#0f0f0f", padding: "1.2rem 1.5rem", textAlign: "center" },
  statNum: { fontFamily: "'JetBrains Mono', monospace", fontSize: "1.6rem", color: "#00ff87", fontWeight: 700 },
  statLabel: { fontSize: "0.75rem", color: "#555", marginTop: "4px" },
  section: { padding: "3.5rem 2rem", maxWidth: "760px", margin: "0 auto" },
  sectionLabel: { fontFamily: "'JetBrains Mono', monospace", fontSize: "0.72rem", color: "#00ff87", letterSpacing: "0.12em", marginBottom: "0.6rem" },
  sectionTitle: { fontSize: "1.5rem", fontWeight: 500, color: "#f0f0f0", marginBottom: "0.6rem" },
  sectionSub: { fontSize: "0.9rem", color: "#666", marginBottom: "2rem" },
  services: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1px", background: "#1a1a1a", borderRadius: "10px", overflow: "hidden" },
  service: { background: "#0f0f0f", padding: "1.5rem" },
  serviceIcon: { fontSize: "1.4rem", marginBottom: "0.8rem" },
  serviceH3: { fontSize: "0.95rem", fontWeight: 500, color: "#e0e0e0", marginBottom: "0.5rem" },
  serviceP: { fontSize: "0.82rem", color: "#666", lineHeight: 1.6 },
  serviceTag: { display: "inline-block", marginTop: "0.8rem", fontFamily: "'JetBrains Mono', monospace", fontSize: "0.68rem", color: "#00ff8799", background: "#0d1f12", padding: "2px 8px", borderRadius: "3px" },
  stack: { display: "flex", flexWrap: "wrap", gap: "8px", marginTop: "1rem" },
  chip: { background: "#111", border: "0.5px solid #222", color: "#888", fontFamily: "'JetBrains Mono', monospace", fontSize: "0.72rem", padding: "5px 12px", borderRadius: "4px" },
  chipActive: { borderColor: "#00ff8740", color: "#00ff87", background: "#0d1f12" },
  contactBox: { background: "#0f0f0f", border: "0.5px solid #1e1e1e", borderRadius: "10px", padding: "2rem", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "1rem", flexWrap: "wrap" },
  contactH3: { fontSize: "1.1rem", fontWeight: 500, color: "#f0f0f0" },
  contactP: { fontSize: "0.85rem", color: "#666", marginTop: "4px" },
  divider: { height: "0.5px", background: "#141414", maxWidth: "760px", margin: "0 auto" },
  footer: { padding: "1.5rem 2rem", borderTop: "0.5px solid #1a1a1a", maxWidth: "760px", margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem" },
  footerLogo: { fontFamily: "'JetBrains Mono', monospace", fontSize: "0.85rem", color: "#333" },
  footerP: { fontSize: "0.78rem", color: "#333" },
};

const services = [
  { icon: "⚡", title: "Performance injection", desc: "Slow React app? I refactor your state, data-fetching, and component tree to hit 100 on Lighthouse.", tag: "TanStack Query · memo · lazy()" },
  { icon: "🎨", title: "UI rescue", desc: "Turns clunky developer-designed interfaces into branded, conversion-ready products.", tag: "MUI · custom themes · motion" },
  { icon: "🧩", title: "Component systems", desc: "I build your design system as a reusable React library so your team ships faster forever.", tag: "Storybook · MUI tokens" },
  { icon: "🚀", title: "Prototype sprint", desc: "Figma to production-ready frontend in 14 days. No backend needed — I'll wire Supabase.", tag: "Vite · React · 14 days" },
];

const chips = [
  { label: "React", active: true }, { label: "MUI", active: true },
  { label: "TanStack Query", active: true }, { label: "Vite", active: true },
  { label: "Tailwind" }, { label: "TypeScript" },
  { label: "Framer Motion" }, { label: "Vercel" },
  { label: "Supabase" }, { label: "Figma" },
];

export default function App() {
  return (
    <div style={styles.root}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;700&family=Inter:wght@400;500;600&display=swap');
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0.2} }
        * { box-sizing: border-box; margin: 0; padding: 0; }
      `}</style>

      <nav style={styles.nav}>
        <div style={styles.logo}><span style={styles.logoMuted}>~/</span>sudosam</div>
        <div style={styles.navLinks}>
          <a style={styles.navLink}>services</a>
          <a style={styles.navLink}>stack</a>
          <a style={styles.navLink}>work</a>
        </div>
        <button style={styles.hireBtn}>hire me →</button>
      </nav>

      <section style={styles.hero}>
        <div style={styles.badge}><span style={styles.dot} />available for projects</div>
        <h1 style={styles.h1}>Superuser authority<br />for your <em style={styles.accent}>frontend.</em></h1>
        <p style={styles.heroP}>High-performance React interfaces. Zero-lag data. UI systems that scale. Specialized for high-growth startups and internal tools that actually work.</p>
        <div style={styles.heroActions}>
          <button style={styles.btnPrimary}>view my work</button>
          <button style={styles.btnGhost}>hello@sudosam.in</button>
        </div>
      </section>

      <div style={styles.stats}>
        {[["3+", "years in React"], ["100", "lighthouse score target"], ["0ms", "tolerance for lag"]].map(([num, label]) => (
          <div key={label} style={styles.stat}>
            <div style={styles.statNum}>{num}</div>
            <div style={styles.statLabel}>{label}</div>
          </div>
        ))}
      </div>

      <div style={{ ...styles.divider, marginTop: "3rem" }} />

      <section style={styles.section}>
        <div style={styles.sectionLabel}>// services</div>
        <div style={styles.sectionTitle}>What I fix</div>
        <div style={styles.sectionSub}>Three high-value packages — no hourly billing, no scope creep.</div>
        <div style={styles.services}>
          {services.map(s => (
            <div key={s.title} style={styles.service}>
              <div style={styles.serviceIcon}>{s.icon}</div>
              <h3 style={styles.serviceH3}>{s.title}</h3>
              <p style={styles.serviceP}>{s.desc}</p>
              <span style={styles.serviceTag}>{s.tag}</span>
            </div>
          ))}
        </div>
      </section>

      <div style={styles.divider} />

      <section style={styles.section}>
        <div style={styles.sectionLabel}>// tech stack</div>
        <div style={styles.sectionTitle}>What I use</div>
        <div style={styles.stack}>
          {chips.map(c => (
            <span key={c.label} style={c.active ? { ...styles.chip, ...styles.chipActive } : styles.chip}>{c.label}</span>
          ))}
        </div>
      </section>

      <div style={styles.divider} />

      <section style={styles.section}>
        <div style={styles.sectionLabel}>// contact</div>
        <div style={styles.contactBox}>
          <div>
            <h3 style={styles.contactH3}>Let's build something fast.</h3>
            <p style={styles.contactP}>Available for project-based work. Response within 24h.</p>
          </div>
          <button style={styles.btnPrimary}>hello@sudosam.in →</button>
        </div>
      </section>

      <footer style={styles.footer}>
        <div style={styles.footerLogo}>sudosam.in</div>
        <p style={styles.footerP}>© 2026 · Bengaluru, India · Frontend Studio</p>
      </footer>
    </div>
  );
}