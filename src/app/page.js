"use client";

import { useEffect, useRef, useState, useCallback } from "react";

/* ─────────────────────────────────────────
   DATA
───────────────────────────────────────── */
const PROJECT_DATA = {
  proj1: {
    bg: "linear-gradient(135deg,#1a0f2e,#2d1b69)",
    emoji: "🛒",
    tag: "UI/UX · E-Commerce · Mobile",
    title: "ShopSphere Redesign",
    desc: "A comprehensive UX overhaul of an underperforming e-commerce platform, focusing on reducing friction in the purchase journey and increasing conversion rates through data-driven design decisions.",
    problem:
      "The existing platform had a cart abandonment rate of 68%, significantly above the industry average. Users reported confusion during checkout, poor product discovery, and a dated visual interface that eroded trust.",
    research:
      "Conducted 12 user interviews and 3 usability testing sessions. Created affinity maps from qualitative data, identified 5 primary pain points. Competitive analysis of 8 leading e-commerce platforms. Built user personas and journey maps.",
    metrics: [["−34%", "Cart Abandonment"], ["↑52%", "Conversion Rate"], ["+4.6★", "User Rating"]],
  },
  proj2: {
    bg: "linear-gradient(135deg,#0a1628,#0d3b5e)",
    emoji: "💊",
    tag: "UI/UX · Health Tech · Web App",
    title: "MedTrack Health Dashboard",
    desc: "An accessibility-first medication management platform designed for patients with chronic conditions. The design prioritizes clarity, trust, and ease of use for users of all digital literacy levels.",
    problem:
      "Patients with chronic conditions frequently missed medications due to complex schedules. Existing apps were either overly medical and intimidating, or too simplistic to handle complex regimens.",
    research:
      "Partnered with healthcare professionals for domain expertise. Conducted accessibility audits and tested with users of varying ability. Applied WCAG 2.1 AA standards throughout. Ran 4 rounds of usability testing.",
    metrics: [["↑47%", "Adherence Rate"], ["2.1s", "Task Time ↓"], ["AAA", "Accessibility"]],
  },
  proj3: {
    bg: "linear-gradient(135deg,#0f1a0a,#1e3d12)",
    emoji: "🌱",
    tag: "UI/UX · Sustainability · Mobile",
    title: "GreenRoot Sustainability App",
    desc: "An eco-lifestyle companion app that gamifies sustainable daily habits. Designed to motivate behavioral change through positive reinforcement and community challenges.",
    problem:
      "Despite growing eco-consciousness, most people lack a practical, engaging way to track and improve their environmental footprint. Existing apps felt guilt-driven rather than empowering.",
    research:
      "Surveyed 200+ millennials and Gen-Z users on sustainability habits. Researched behavioral psychology and gamification principles. Identified 3 key motivation patterns: progress, community, and identity.",
    metrics: [["🥈 2nd", "National Competition"], ["↑83%", "Daily Active Use"], ["4.8★", "Prototype Rating"]],
  },
  proj4: {
    bg: "linear-gradient(135deg,#1a1208,#3d2e0a)",
    emoji: "🎓",
    tag: "Front-End · Vue.js · Web App",
    title: "EduFlow Learning Platform",
    desc: "A modern LMS front-end built with Vue.js and Tailwind CSS. Features animated transitions, dark mode, component-driven architecture, and a clean student dashboard.",
    problem:
      "Campus learning platforms were outdated, slow, and visually unappealing. Students disengaged from platforms that felt like admin tools rather than learning experiences.",
    research:
      "Reviewed popular LMS platforms (Notion, Linear-inspired layouts). Collaborated with UX team to translate designs into components. Focused on performance optimization and smooth animation.",
    metrics: [["↑60%", "Engagement Time"], ["<1.2s", "Load Time"], ["98", "Lighthouse Score"]],
  },
  proj5: {
    bg: "linear-gradient(135deg,#180a1a,#3d0f4a)",
    emoji: "🎵",
    tag: "UI/UX · Mobile · Concept",
    title: "Melodia Music Discovery",
    desc: 'A bold, mood-driven music discovery concept app. Features immersive album art backgrounds, swipe-based discovery, and a unique "mood board" music curation system.',
    problem:
      "Existing music apps prioritize algorithms over intentional discovery. Users want to explore music based on mood and moment, not just listening history.",
    research:
      "Analyzed UX patterns from Spotify, Apple Music, Tidal. Conducted co-design sessions with 8 music enthusiasts. Prototyped 3 interaction paradigms and tested for delight vs. usability balance.",
    metrics: [["4.9★", "Prototype Score"], ["↑76%", "Delight Factor"], ["12", "Micro-interactions"]],
  },
  proj6: {
    bg: "linear-gradient(135deg,#0a1218,#0d2f45)",
    emoji: "🏦",
    tag: "UI/UX · Fintech · Mobile",
    title: "FinWise Personal Finance",
    desc: "A clean, card-based personal budgeting app targeting Gen-Z users. Designed to demystify financial management through beautiful data visualization and zero-jargon UX copy.",
    problem:
      "Gen-Z users found traditional banking apps intimidating and overwhelming. Key challenge: make finance feel approachable, even fun, without sacrificing functionality.",
    research:
      "Interviewed 20 users aged 18–26 about financial habits and anxieties. Identified 'financial anxiety' as primary design challenge. Tested color psychology for financial contexts. Simplified terminology throughout.",
    metrics: [["↑41%", "Onboarding Completion"], ["3.2min", "Avg. Session"], ["−58%", "Support Tickets"]],
  },
};

const PROJECTS = [
  { id: "proj1", num: "01", tags: ["UI/UX", "Mobile"], bg: "linear-gradient(135deg,#1a0f2e,#2d1b69)", emoji: "🛒", title: "E-Commerce Redesign — ShopSphere", desc: "Complete UX overhaul of a struggling e-commerce platform, reducing cart abandonment by 34% through research-driven redesign.", tools: "Figma · Usability Testing" },
  { id: "proj2", num: "02", tags: ["UI/UX", "Web App"], bg: "linear-gradient(135deg,#0a1628,#0d3b5e)", emoji: "💊", title: "MedTrack — Health Dashboard", desc: "A patient medication management web app designed with accessibility-first principles. Increased medication adherence by 47%.", tools: "Figma · Vue.js · User Research" },
  { id: "proj3", num: "03", tags: ["UI/UX", "Branding"], bg: "linear-gradient(135deg,#0f1a0a,#1e3d12)", emoji: "🌱", title: "GreenRoot — Sustainability App", desc: "An eco-lifestyle app encouraging daily sustainable habits. Won 2nd place at a national design competition.", tools: "Figma · Prototyping" },
  { id: "proj4", num: "04", tags: ["Front-End", "Web"], bg: "linear-gradient(135deg,#1a1208,#3d2e0a)", emoji: "🎓", title: "EduFlow — Learning Platform", desc: "Designed and developed a learning management system front-end using Vue.js, with animated micro-interactions and dark mode.", tools: "Vue.js · Tailwind · CSS Animations" },
  { id: "proj5", num: "05", tags: ["UI/UX", "Mobile"], bg: "linear-gradient(135deg,#180a1a,#3d0f4a)", emoji: "🎵", title: "Melodia — Music Discovery App", desc: "A Spotify-inspired concept with a focus on mood-based music discovery. Fully animated Figma prototype.", tools: "Figma · Lottie · Prototyping" },
  { id: "proj6", num: "06", tags: ["UI/UX", "Fintech"], bg: "linear-gradient(135deg,#0a1218,#0d2f45)", emoji: "🏦", title: "FinWise — Personal Finance", desc: "Simplifying personal budgeting for Gen-Z. Clean, card-based UI with intuitive data visualization and onboarding flow.", tools: "Figma · User Testing · Charts" },
];

/* ─────────────────────────────────────────
   ICONS (inline SVGs as components)
───────────────────────────────────────── */
const ArrowRight = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M5 12h14M12 5l7 7-7 7" />
  </svg>
);
const ExternalLink = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3" />
  </svg>
);
const SendIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
  </svg>
);
const ChevronRight = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" opacity="0.4">
    <path d="M5 12h14M12 5l7 7-7 7" />
  </svg>
);
const DesignIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="3" y="3" width="18" height="18" rx="2" />
    <path d="M9 9h6M9 13h4" />
  </svg>
);
const CodeIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="16 18 22 12 16 6" />
    <polyline points="8 6 2 12 8 18" />
  </svg>
);

/* ─────────────────────────────────────────
   MODAL COMPONENT
───────────────────────────────────────── */
function CaseStudyModal({ projectId, onClose }) {
  const d = PROJECT_DATA[projectId];
  if (!d) return null;

  return (
    <div
      className={`modal-overlay ${projectId ? "open" : ""}`}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div className="modal">
        <div className="modal-hero" style={{ background: d.bg }}>
          <span style={{ fontSize: "72px", position: "relative", zIndex: 1 }}>{d.emoji}</span>
          <div className="modal-hero-overlay" />
        </div>
        <div className="modal-body">
          <button className="modal-close" onClick={onClose}>✕</button>
          <div className="modal-tag">{d.tag}</div>
          <h2 className="modal-title">{d.title}</h2>
          <p className="modal-desc">{d.desc}</p>
          <div className="modal-section">
            <div className="modal-section-title">Problem Statement</div>
            <p>{d.problem}</p>
          </div>
          <div className="modal-section">
            <div className="modal-section-title">Research &amp; Discovery</div>
            <p>{d.research}</p>
          </div>
          <div className="modal-section">
            <div className="modal-section-title">Design Process</div>
            <div className="modal-process-grid">
              {[["🔍","Empathize"],["💡","Define"],["✏️","Ideate"],["🚀","Prototype"]].map(([icon, label]) => (
                <div key={label} className="modal-process-step">
                  <div className="step-icon">{icon}</div>
                  <div className="step-label">{label}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="modal-section">
            <div className="modal-section-title">Results &amp; Impact</div>
            <div className="modal-metrics">
              {d.metrics.map(([val, label]) => (
                <div key={label} className="modal-metric">
                  <div className="modal-metric-val">{val}</div>
                  <div className="modal-metric-label">{label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────
   MAIN PAGE
───────────────────────────────────────── */
export default function Home() {
  const canvasRef = useRef(null);
  const cursorRef = useRef(null);
  const ringRef = useRef(null);
  const [activeModal, setActiveModal] = useState(null);
  const [formSent, setFormSent] = useState(false);

  /* ── Aurora background canvas ── */
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let W, H, t = 0;
    let rafId;
    const orbs = [
      { x: 0.2, y: 0.3, r: 0.35, cx: 200, cy: 150, col: "200,169,126", sp: 0.0005 },
      { x: 0.8, y: 0.7, r: 0.30, cx: 150, cy: 200, col: "94,196,196",  sp: 0.0007 },
      { x: 0.5, y: 0.5, r: 0.25, cx: 100, cy: 100, col: "180,130,200", sp: 0.0003 },
    ];
    function resize() {
      W = canvas.width = window.innerWidth;
      H = canvas.height = window.innerHeight;
    }
    function draw() {
      ctx.clearRect(0, 0, W, H);
      orbs.forEach((o) => {
        const ox = o.x * W + Math.sin(t * o.sp * 1000) * o.cx;
        const oy = o.y * H + Math.cos(t * o.sp * 1000) * o.cy;
        const r  = Math.min(W, H) * o.r;
        const g  = ctx.createRadialGradient(ox, oy, 0, ox, oy, r);
        g.addColorStop(0, `rgba(${o.col},0.12)`);
        g.addColorStop(1, `rgba(${o.col},0)`);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(ox, oy, r, 0, Math.PI * 2);
        ctx.fill();
      });
      t++;
      rafId = requestAnimationFrame(draw);
    }
    window.addEventListener("resize", resize);
    resize();
    draw();
    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(rafId);
    };
  }, []);

  /* ── Custom cursor ── */
  useEffect(() => {
    let mx = 0, my = 0, rx = 0, ry = 0;
    let rafId;
    const cur  = cursorRef.current;
    const ring = ringRef.current;
    if (!cur || !ring) return;

    const onMove = (e) => { mx = e.clientX; my = e.clientY; };
    document.addEventListener("mousemove", onMove);

    function anim() {
      if (cur)  { cur.style.left  = mx + "px"; cur.style.top  = my + "px"; }
      rx += (mx - rx) * 0.12;
      ry += (my - ry) * 0.12;
      if (ring) { ring.style.left = rx + "px"; ring.style.top = ry + "px"; }
      rafId = requestAnimationFrame(anim);
    }
    anim();
    return () => {
      document.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(rafId);
    };
  }, []);

  /* ── Scroll reveal ── */
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("visible"); }),
      { threshold: 0.12 }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  /* ── Skill bars ── */
  useEffect(() => {
    const groups = document.querySelectorAll(".skill-group");
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll(".skill-fill").forEach((fill) => {
              const w = parseFloat(fill.dataset.w || 0.8);
              fill.style.transform = `scaleX(${w})`;
            });
          }
        });
      },
      { threshold: 0.3 }
    );
    groups.forEach((g) => obs.observe(g));
    return () => obs.disconnect();
  }, []);

  /* ── Navbar scroll tint ── */
  useEffect(() => {
    const nav = document.querySelector("nav");
    const onScroll = () => {
      if (!nav) return;
      nav.style.background =
        window.scrollY > 20 ? "rgba(8,10,15,0.85)" : "rgba(8,10,15,0.6)";
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* ── Keyboard close modal ── */
  useEffect(() => {
    const onKey = (e) => { if (e.key === "Escape") setActiveModal(null); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  /* ── Lock scroll when modal open ── */
  useEffect(() => {
    document.body.style.overflow = activeModal ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [activeModal]);

  /* ── Form submit ── */
  const handleSubmit = useCallback(() => {
    setFormSent(true);
    setTimeout(() => setFormSent(false), 3000);
  }, []);

  return (
    <>
      {/* BACKGROUND CANVAS */}
      <canvas ref={canvasRef} id="bg-canvas" />

      {/* CUSTOM CURSOR */}
      <div ref={cursorRef} className="cursor" id="cursor" />
      <div ref={ringRef} className="cursor-ring" id="cursor-ring" />

      {/* ═══ NAVBAR ═══ */}
      <nav>
        <div className="nav-logo">A<span>.</span>P</div>
        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Work</a>
          <a href="#experience">Experience</a>
          <a href="#certifications">Certifications</a>
          <a href="#contact" className="nav-cta">Let&apos;s Talk</a>
        </div>
      </nav>

      {/* ═══ HERO ═══ */}
      <section id="hero">
        <div className="hero-inner">
          <div className="hero-badge">
            <span className="hero-badge-dot" />
            Available for new opportunities
          </div>
          <h1 className="hero-name">
            <span className="line1">Amanda Pricillia</span>
            <br />
            <span className="line2">Hendriyan</span>
          </h1>
          <p className="hero-title">UI/UX Designer &amp; Front-End Developer</p>
          <p className="hero-tagline">
            Crafting <em>beautiful</em>, user-centered digital experiences — where thoughtful design meets clean, purposeful code.
          </p>
          <div className="hero-ctas">
            <a href="#projects" className="btn-primary">
              View My Work <ArrowRight />
            </a>
            <a href="#contact" className="btn-secondary">
              Get in Touch
            </a>
          </div>
        </div>
        <div className="hero-scroll">
          <div className="scroll-line" />
          <span>Scroll</span>
        </div>
      </section>

      <div className="container"><div className="section-divider" /></div>

      {/* ═══ ABOUT ═══ */}
      <section id="about">
        <div className="container">
          <div className="about-grid">
            <div className="about-image-wrap reveal">
              <div className="about-image-frame">
                <div className="about-initials">APH</div>
              </div>
              <div className="about-deco" />
              <div className="about-stat-row">
                <div className="about-stat">
                  <div className="about-stat-num">2+</div>
                  <div className="about-stat-label">Years Experience</div>
                </div>
                <div className="about-stat">
                  <div className="about-stat-num">12+</div>
                  <div className="about-stat-label">Projects Delivered</div>
                </div>
                <div className="about-stat">
                  <div className="about-stat-num">8+</div>
                  <div className="about-stat-label">Certifications</div>
                </div>
              </div>
            </div>
            <div className="about-text reveal reveal-delay-2">
              <div className="section-label">About Me</div>
              <h2 className="section-title">
                Designing with intent,<br /><em>building with precision</em>
              </h2>
              <p>
                I&apos;m a <strong>Software Engineering graduate</strong> whose heart lives in design. While my degree gave me a strong foundation in systems thinking and technical architecture, I discovered my truest passion in the space where aesthetics meets functionality.
              </p>
              <p>
                My journey into <strong>UI/UX Design</strong> began with a simple question: why do some digital products feel effortless while others frustrate? That question became an obsession, and soon a craft — one I continue to refine through every project, prototype, and pixel.
              </p>
              <p>
                What sets me apart is the ability to <strong>design and build</strong>. I bridge the gap between design vision and technical reality, ensuring that what&apos;s designed can be faithfully brought to life.
              </p>
              <div className="about-tags">
                {["Design Thinking","User Research","Figma","Front-End Dev","Prototyping","Visual Design"].map((t) => (
                  <span key={t} className="about-tag">{t}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="container"><div className="section-divider" /></div>

      {/* ═══ SKILLS ═══ */}
      <section id="skills">
        <div className="container">
          <div style={{ textAlign:"center", maxWidth:"560px", margin:"0 auto 60px" }} className="reveal">
            <div className="section-label" style={{ justifyContent:"center" }}>Skills &amp; Expertise</div>
            <h2 className="section-title">Fluent in both design<br /><em>language &amp; code</em></h2>
          </div>
          <div className="skills-grid">
            {/* UI/UX Skills */}
            <div className="skill-group reveal">
              <div className="skill-group-title"><DesignIcon /> UI/UX Design</div>
              {[
                { name: "Figma", pct: "95%", w: 0.95 },
                { name: "Wireframing & Prototyping", pct: "90%", w: 0.90 },
                { name: "User Research", pct: "85%", w: 0.85 },
                { name: "Design Thinking", pct: "92%", w: 0.92 },
                { name: "Visual Design Systems", pct: "88%", w: 0.88 },
              ].map(({ name, pct, w }) => (
                <div key={name} className="skill-item">
                  <div className="skill-row">
                    <span className="skill-name">{name}</span>
                    <span className="skill-pct">{pct}</span>
                  </div>
                  <div className="skill-bar">
                    <div className="skill-fill" data-w={w} />
                  </div>
                </div>
              ))}
            </div>
            {/* Dev Skills */}
            <div className="skill-group reveal reveal-delay-2">
              <div className="skill-group-title"><CodeIcon /> Front-End Development</div>
              <div style={{ marginBottom: "20px" }}>
                <div className="skill-row" style={{ marginBottom:"14px" }}>
                  <span className="skill-name">Core Technologies</span>
                </div>
                <div className="skill-chips">
                  {["HTML5","CSS3","JavaScript","Responsive Design"].map((c) => (
                    <span key={c} className="skill-chip">{c}</span>
                  ))}
                </div>
              </div>
              <div style={{ marginBottom: "20px" }}>
                <div className="skill-row" style={{ marginBottom:"14px" }}>
                  <span className="skill-name">Frameworks &amp; Tools</span>
                </div>
                <div className="skill-chips">
                  {["Vue.js","Nuxt","Tailwind CSS","Git"].map((c) => (
                    <span key={c} className="skill-chip">{c}</span>
                  ))}
                </div>
              </div>
              <div>
                <div className="skill-row" style={{ marginBottom:"14px" }}>
                  <span className="skill-name">Design-to-Dev</span>
                </div>
                <div className="skill-chips">
                  {["Design Handoff","Component Systems","Animation"].map((c) => (
                    <span key={c} className="skill-chip">{c}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="container"><div className="section-divider" /></div>

      {/* ═══ PROJECTS ═══ */}
      <section id="projects">
        <div className="container">
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-end", marginBottom:"52px" }} className="reveal">
            <div>
              <div className="section-label">Selected Work</div>
              <h2 className="section-title">Projects that<br /><em>tell a story</em></h2>
            </div>
            <p className="section-sub" style={{ maxWidth:"320px", textAlign:"right" }}>
              Each project represents a design challenge solved through research, iteration, and craft.
            </p>
          </div>
          <div className="projects-grid">
            {PROJECTS.map((p, i) => (
              <div
                key={p.id}
                className={`project-card glass-card reveal${i % 3 === 1 ? " reveal-delay-1" : i % 3 === 2 ? " reveal-delay-2" : ""}`}
                onClick={() => setActiveModal(p.id)}
              >
                <div className="project-thumb">
                  <div className="project-thumb-bg" style={{ background: p.bg }}>{p.emoji}</div>
                  <div className="project-thumb-overlay" />
                  <span className="project-num">{p.num}</span>
                </div>
                <div className="project-body">
                  <div className="project-tags">
                    {p.tags.map((t) => <span key={t} className="project-tag">{t}</span>)}
                  </div>
                  <h3 className="project-title">{p.title}</h3>
                  <p className="project-desc">{p.desc}</p>
                  <div className="project-footer">
                    <span className="project-tools">{p.tools}</span>
                    <span className="project-link">
                      Case Study <ArrowRight />
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CASE STUDY MODAL */}
      {activeModal && (
        <CaseStudyModal projectId={activeModal} onClose={() => setActiveModal(null)} />
      )}

      <div className="container"><div className="section-divider" /></div>

      {/* ═══ EXPERIENCE ═══ */}
      <section id="experience">
        <div className="container">
          <div style={{ display:"grid", gridTemplateColumns:"1fr 2fr", gap:"80px", alignItems:"start" }}>
            <div className="reveal" style={{ position:"sticky", top:"100px" }}>
              <div className="section-label">Journey</div>
              <h2 className="section-title">Experience &amp;<br /><em>Timeline</em></h2>
              <p className="section-sub">Every role shaped my perspective on design, engineering, and building things people love.</p>
            </div>
            <div className="timeline reveal reveal-delay-2">
              {[
                {
                  date: "2024 — Present",
                  role: "UI/UX Designer",
                  org: "Freelance / Independent Projects",
                  desc: "Designing end-to-end digital products for clients across e-commerce, health-tech, and education sectors. Leading UX strategy, wireframing, prototyping, and design system creation.",
                  tags: ["Figma","User Research","Design Systems"],
                },
                {
                  date: "2023 — 2024",
                  role: "UI/UX Design Intern",
                  org: "Tech Startup — Jakarta",
                  desc: "Collaborated with product and engineering teams to redesign the mobile application. Conducted user interviews, created wireframes, and delivered high-fidelity prototypes. Contributed to design-developer handoff documentation.",
                  tags: ["Figma","Prototyping","Usability Testing"],
                },
                {
                  date: "2022 — 2023",
                  role: "Front-End Developer",
                  org: "Campus Project — Software Engineering Dept.",
                  desc: "Built responsive web applications as part of capstone projects. Focused on implementing pixel-perfect designs using Vue.js and CSS animations. Gained deep understanding of component-driven architecture.",
                  tags: ["Vue.js","HTML/CSS","JavaScript"],
                },
                {
                  date: "2021 — 2022",
                  role: "Student — Software Engineering",
                  org: "University — Indonesia",
                  desc: "Completed coursework in algorithms, data structures, software architecture, and web technologies. Joined the campus UI/UX community, which sparked a lifelong passion for human-centered design.",
                  tags: ["Software Engineering","UI/UX Community"],
                },
              ].map((item) => (
                <div key={item.date} className="timeline-item">
                  <div className="timeline-dot" />
                  <div className="timeline-date">{item.date}</div>
                  <div className="timeline-role">{item.role}</div>
                  <div className="timeline-org">{item.org}</div>
                  <div className="timeline-desc">{item.desc}</div>
                  <div className="timeline-tags">
                    {item.tags.map((t) => <span key={t} className="timeline-tag">{t}</span>)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="container"><div className="section-divider" /></div>

      {/* ═══ CERTIFICATIONS ═══ */}
      <section id="certifications">
        <div className="container">
          <div style={{ textAlign:"center", maxWidth:"560px", margin:"0 auto 52px" }} className="reveal">
            <div className="section-label" style={{ justifyContent:"center" }}>Credentials</div>
            <h2 className="section-title">Certifications &amp;<br /><em>Achievements</em></h2>
          </div>
          <div className="certs-grid">
            {[
              { icon:"🎨", title:"Google UX Design Professional Certificate", org:"Google / Coursera", year:"2024" },
              { icon:"🖥️", title:"Meta Front-End Developer Certificate", org:"Meta / Coursera", year:"2024" },
              { icon:"⚡", title:"Figma Advanced Design Systems", org:"Figma / Official", year:"2023" },
              { icon:"🌐", title:"Vue.js — The Complete Guide", org:"Udemy", year:"2023" },
              { icon:"📱", title:"UI/UX Bootcamp — Interaction Design", org:"Interaction Design Foundation", year:"2023" },
              { icon:"🏆", title:"National Design Competition — 2nd Place", org:"GEMASTIK / National IT Competition", year:"2023" },
            ].map((cert, i) => (
              <div key={cert.title} className={`cert-card reveal${i % 3 === 1 ? " reveal-delay-1" : i % 3 === 2 ? " reveal-delay-2" : ""}`}>
                <div className="cert-icon">{cert.icon}</div>
                <div className="cert-title">{cert.title}</div>
                <div className="cert-org">{cert.org}</div>
                <div className="cert-year">{cert.year}</div>
                <a href="#" className="cert-link">
                  View Certificate <ExternalLink />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="container"><div className="section-divider" /></div>

      {/* ═══ CONTACT ═══ */}
      <section id="contact">
        <div className="container">
          <div className="contact-grid">
            <div className="reveal">
              <div className="section-label">Contact</div>
              <h2 className="section-title">Let&apos;s create<br /><em>something great</em></h2>
              <p className="section-sub" style={{ marginBottom: 0 }}>
                Whether it&apos;s a design project, a front-end build, or just a conversation about craft — I&apos;d love to hear from you.
              </p>
              <div className="contact-links">
                {[
                  { href:"mailto:amanda@email.com", icon:"✉️", label:"Email", val:"amanda@email.com" },
                  { href:"https://linkedin.com", icon:"in", label:"LinkedIn", val:"Amanda Pricillia Hendriyan" },
                  { href:"https://dribbble.com", icon:"🏀", label:"Dribbble", val:"@amandaph" },
                  { href:"https://github.com", icon:"⌥", label:"GitHub", val:"github.com/amandaph" },
                ].map((link) => (
                  <a key={link.label} href={link.href} target={link.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="contact-link-item">
                    <div className="contact-link-icon">{link.icon}</div>
                    <div className="contact-link-info">
                      <div className="contact-link-label">{link.label}</div>
                      <div className="contact-link-val">{link.val}</div>
                    </div>
                    <ChevronRight />
                  </a>
                ))}
              </div>
            </div>
            <div className="reveal reveal-delay-2">
              <div className="glass-card" style={{ padding:"36px" }}>
                <div className="contact-form">
                  <div className="form-group">
                    <label className="form-label">Name</label>
                    <input className="form-input" type="text" placeholder="Your full name" />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Email</label>
                    <input className="form-input" type="email" placeholder="your@email.com" />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Subject</label>
                    <input className="form-input" type="text" placeholder="Project inquiry, collaboration..." />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Message</label>
                    <textarea className="form-textarea" placeholder="Tell me about your project or idea..." />
                  </div>
                  <button
                    className={`form-submit${formSent ? " sent" : ""}`}
                    onClick={handleSubmit}
                  >
                    {formSent ? "✓ Message Sent!" : <><span>Send Message</span> <SendIcon /></>}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ FOOTER ═══ */}
      <footer>
        <div className="container">
          <div className="footer-inner">
            <div className="footer-logo">Amanda Pricillia <span>Hendriyan</span></div>
            <p className="footer-copy">© 2025 Amanda Pricillia Hendriyan. Crafted with care.</p>
            <div className="footer-links">
              <a href="#hero">Top</a>
              <a href="#projects">Work</a>
              <a href="#contact">Contact</a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}