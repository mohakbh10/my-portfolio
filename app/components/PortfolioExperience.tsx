"use client";

import { AnimatePresence, motion, MotionConfig, useReducedMotion, useScroll, useSpring } from "motion/react";
import Image from "next/image";
import { ArrowDownRight, ArrowRight, ArrowUpRight, AudioLines, Braces, Command, Github, Layers3, Mail, Moon, Search, Send, Sun, TerminalSquare, UserRound, Volume2, VolumeX, BriefcaseBusiness } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { achievements, certifications, education, experience, profile, projects, skills } from "../data";
import { RotatingWord } from "./RotatingWord";
import "./portfolio-experience.css";

// Edit this list to change Dock destinations. Each `id` must match a section below.
const navItems = [{ id: "work", label: "Work", Icon: BriefcaseBusiness }, { id: "about", label: "About", Icon: UserRound }, { id: "experience", label: "Experience", Icon: Layers3 }, { id: "contact", label: "Contact", Icon: Mail }];

export function PortfolioExperience() {
  const [activeSection, setActiveSection] = useState("work");
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [ambient, setAmbient] = useState(true);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [launcherOpen, setLauncherOpen] = useState(false);
  const [clock, setClock] = useState("");
  const rootRef = useRef<HTMLElement>(null);
  const audioRef = useRef<AudioContext | null>(null);
  const hasManualTheme = useRef(false);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: rootRef });
  const progress = useSpring(scrollYProgress, { stiffness: 110, damping: 28, skipInitialAnimation: true });

  useEffect(() => {
    const update = () => setClock(new Intl.DateTimeFormat(undefined, { hour: "numeric", minute: "2-digit" }).format(new Date()));
    update(); const timer = window.setInterval(update, 15000); return () => window.clearInterval(timer);
  }, []);
  useEffect(() => {
    const saved = window.localStorage.getItem("mohak-portfolio-theme-choice");
    const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");
    if (saved === "dark" || saved === "light") {
      hasManualTheme.current = true;
      setTheme(saved);
    } else {
      setTheme(systemTheme.matches ? "dark" : "light");
    }
    const syncSystemTheme = (event: MediaQueryListEvent) => {
      if (!hasManualTheme.current) setTheme(event.matches ? "dark" : "light");
    };
    systemTheme.addEventListener("change", syncSystemTheme);
    return () => systemTheme.removeEventListener("change", syncSystemTheme);
  }, []);
  const toggleTheme = () => setTheme((current) => {
    const next = current === "light" ? "dark" : "light";
    hasManualTheme.current = true;
    window.localStorage.setItem("mohak-portfolio-theme-choice", next);
    return next;
  });
  useEffect(() => () => { void audioRef.current?.close(); }, []);
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") { event.preventDefault(); setLauncherOpen(true); }
      if (event.key === "Escape") setLauncherOpen(false);
    };
    window.addEventListener("keydown", onKeyDown); return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const playUiSound = (kind: "thock" | "tick") => {
    if (!soundEnabled || typeof window === "undefined") return;
    const context = audioRef.current ?? new AudioContext();
    audioRef.current = context;
    if (context.state === "suspended") void context.resume();
    const now = context.currentTime;
    // Original, tiny UI contact sound: filtered noise for the keycap texture,
    // with a quiet falling tone for the rounded body of the thock.
    const buffer = context.createBuffer(1, Math.ceil(context.sampleRate * .055), context.sampleRate);
    const samples = buffer.getChannelData(0);
    for (let index = 0; index < samples.length; index += 1) samples[index] = (Math.random() * 2 - 1) * (1 - index / samples.length);
    const noise = context.createBufferSource(); noise.buffer = buffer;
    const filter = context.createBiquadFilter(); filter.type = kind === "thock" ? "lowpass" : "highpass"; filter.frequency.value = kind === "thock" ? 1150 : 2200; filter.Q.value = .65;
    const noiseGain = context.createGain(); const end = kind === "thock" ? .045 : .022;
    noiseGain.gain.setValueAtTime(.0001, now); noiseGain.gain.exponentialRampToValueAtTime(kind === "thock" ? .12 : .045, now + .002); noiseGain.gain.exponentialRampToValueAtTime(.0001, now + end);
    noise.connect(filter); filter.connect(noiseGain); noiseGain.connect(context.destination); noise.start(now); noise.stop(now + .055);
    if (kind === "thock") {
      const body = context.createOscillator(); const bodyGain = context.createGain();
      body.type = "sine"; body.frequency.setValueAtTime(104, now); body.frequency.exponentialRampToValueAtTime(48, now + .1);
      bodyGain.gain.setValueAtTime(.0001, now); bodyGain.gain.exponentialRampToValueAtTime(.065, now + .005); bodyGain.gain.exponentialRampToValueAtTime(.0001, now + .14);
      body.connect(bodyGain); bodyGain.connect(context.destination); body.start(now); body.stop(now + .15);
    }
  };
  const handleClickCapture = (event: React.MouseEvent<HTMLElement>) => {
    const target = event.target as HTMLElement;
    if (target.closest("button")) playUiSound("thock");
    else if (target.closest("a")) playUiSound("tick");
  };
  useEffect(() => {
    const sections = navItems.map((item) => document.getElementById(item.id)).filter(Boolean) as HTMLElement[];
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActiveSection(visible.target.id);
    }, { rootMargin: "-25% 0px -55% 0px", threshold: [0, .15, .35, .6] });
    sections.forEach((section) => observer.observe(section)); return () => observer.disconnect();
  }, []);

  return <MotionConfig reducedMotion="user">
    <main ref={rootRef} onClickCapture={handleClickCapture} data-theme={theme} className={`portfolio-root ${ambient ? "ambient-enabled" : "ambient-muted"}`}>
      <div className="portfolio-grain" aria-hidden="true"/><motion.div className="portfolio-progress" style={{ scaleX: progress }}/>
      <header className="portfolio-menubar"><a className="portfolio-brand" href="#top" aria-label="Mohak Bhattacharya, back to top"><Image className="portfolio-avatar" src="/images/mohak-pixel-avatar.png" alt="" width={1254} height={1254} priority/><span>MOHAK</span></a><div className="menubar-current"><i/>{navItems.find((item) => item.id === activeSection)?.label.toUpperCase()}</div><div className="portfolio-status"><button onClick={() => setAmbient((value) => !value)} aria-pressed={ambient} aria-label={ambient ? "Turn ambient light off" : "Turn ambient light on"} className={ambient ? "status-sheen active ambient-toggle" : "status-sheen ambient-toggle"} title="Ambient light"><AudioLines size={15}/></button><button onClick={() => setSoundEnabled((value) => !value)} aria-pressed={soundEnabled} aria-label={soundEnabled ? "Turn interface sounds off" : "Turn interface sounds on"} className={soundEnabled ? "status-sheen active sound-enabled" : "status-sheen"} title={soundEnabled ? "Interface sounds on" : "Interface sounds off"}>{soundEnabled ? <Volume2 size={15}/> : <VolumeX size={15}/>}</button><button onClick={toggleTheme} aria-pressed={theme === "dark"} className="status-sheen theme-toggle" aria-label={theme === "dark" ? "Switch to pearl light mode" : "Switch to dark mode"} title={theme === "dark" ? "Pearl light mode" : "Dark mode"}>{theme === "dark" ? <Sun size={15}/> : <Moon size={15}/>}</button><span className="menubar-clock">{clock || "--:--"}</span><button className="spotlight-launch" onClick={() => setLauncherOpen(true)} aria-label="Open quick launcher"><Search size={14}/><kbd>⌘ K</kbd></button><button className="terminal-launch" onClick={() => setTerminalOpen(true)} aria-label="Open interactive terminal"><TerminalSquare size={15}/><span>CLI</span></button></div></header>

      <div id="top" className="hero-anchor"/>
      <section className="portfolio-hero" aria-labelledby="hero-title"><div className="hero-copy"><p className="hero-status"><i/> AVAILABLE FOR INTERESTING WORK <span>·</span> KOLKATA, IN</p><h1 id="hero-title">Ideas into<br/><span className="hero-into">digital</span> <RotatingWord/><b className="hero-period">.</b></h1><p className="hero-description">I&apos;m Mohak — a computer science student who enjoys turning ambitious ideas into thoughtful, tangible experiences.</p><div className="hero-actions"><a className="hero-primary" href="#work">Explore my work <ArrowDownRight size={17}/></a><a className="hero-secondary" href="#contact">Let&apos;s talk <ArrowRight size={16}/></a></div><div className="hero-microcopy"><span>SOFTWARE / SYSTEMS / IDEAS</span><span>01 — 04</span></div></div><HeroSignal reducedMotion={reducedMotion}/><a className="hero-scroll" href="#work"><span>SCROLL TO EXPLORE</span><div><i/><ArrowDownRight size={15}/></div></a></section>

      <div className="signal-marquee" aria-label="Think, build, learn, iterate"><div className="signal-marquee-track"><span>THINK <b>✳</b> BUILD <b>✳</b> LEARN <b>✳</b> ITERATE <b>✳</b></span><span aria-hidden="true">THINK <b>✳</b> BUILD <b>✳</b> LEARN <b>✳</b> ITERATE <b>✳</b></span></div></div>

      <ProjectsSection/>
      <AboutSection/>
      <ExperienceSection/>
      <ContactSection/>
      <footer className="portfolio-footer"><span>© 2026 MOHAK BHATTACHARYA</span><span>DESIGNED & BUILT WITH INTENTION</span><a href="#top">BACK TO TOP ↑</a></footer>
      <TerminalOverlay open={terminalOpen} onClose={() => setTerminalOpen(false)}/>
      <QuickLauncher open={launcherOpen} onClose={() => setLauncherOpen(false)} onTerminal={() => setTerminalOpen(true)}/>
      <nav className="portfolio-dock" aria-label="Main section navigation">{navItems.map(({ id, label, Icon }) => <motion.a key={id} href={`#${id}`} aria-label={`Go to ${label}`} className={`dock-link ${activeSection === id ? "active" : ""}`} onHoverStart={() => playUiSound("tick")} whileHover={{ y: -8, scale: 1.16 }} whileTap={{ scale: .94 }} transition={{ type: "spring", stiffness: 420, damping: 24 }}><span className="dock-tile"><Icon size={18} strokeWidth={1.7}/></span><span className="dock-tooltip">{label}</span>{activeSection === id && <i className="dock-running"/>}</motion.a>)}<span className="dock-divider"/><motion.button className="dock-link dock-cli" onClick={() => setTerminalOpen(true)} aria-label="Open terminal" onHoverStart={() => playUiSound("tick")} whileHover={{ y: -8, scale: 1.16 }} whileTap={{ scale: .94 }} transition={{ type: "spring", stiffness: 420, damping: 24 }}><span className="dock-tile"><TerminalSquare size={18} strokeWidth={1.7}/></span><span className="dock-tooltip">Terminal</span></motion.button></nav>
    </main>
  </MotionConfig>;
}

function HeroSignal({ reducedMotion }: { reducedMotion: boolean | null }) {
  return <motion.div className="hero-signal" initial={reducedMotion ? false : { opacity: 0, scale: .9, y: 18 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ duration: .8, ease: [0.22,1,.36,1], delay: .12 }} aria-label="Abstract silver orbital network illustration"><div className="signal-halo halo-a"/><div className="signal-halo halo-b"/><div className="signal-sphere"><div className="sphere-reflection"/><div className="sphere-band"/></div><div className="signal-orbit orbit-wide"><i/><i/></div><div className="signal-orbit orbit-tall"><i/><i/></div><svg className="signal-connectors" viewBox="0 0 520 460" fill="none" aria-hidden="true"><defs><linearGradient id="signal-line" x1="25" y1="40" x2="470" y2="420"><stop stopColor="#9198a4" stopOpacity=".2"/><stop offset=".52" stopColor="#666d7a" stopOpacity=".78"/><stop offset="1" stopColor="#fff" stopOpacity=".5"/></linearGradient></defs><path d="M55 293 159 95l194 93 111-121M55 293l145 108 153-213 111 165M159 95l41 306" stroke="url(#signal-line)" strokeWidth="1.2"/><circle cx="55" cy="293" r="5"/><circle cx="159" cy="95" r="5"/><circle cx="353" cy="188" r="6"/><circle cx="464" cy="67" r="5"/><circle cx="464" cy="353" r="5"/><circle cx="200" cy="401" r="5"/></svg><span className="signal-tag tag-build">BUILD / 01</span><span className="signal-tag tag-learn">LEARN / 02</span><span className="signal-tag tag-ship">SHIP / 03</span><motion.div className="signal-coordinate" animate={reducedMotion ? undefined : { rotate: 360 }} transition={{ duration: 36, repeat: Infinity, ease: "linear" }}><span>CS</span><i/></motion.div><span className="signal-figure">FIG. 001 &nbsp; / &nbsp; SYSTEMS IN MOTION</span></motion.div>;
}

function ProjectsSection() {
  const [query, setQuery] = useState(""); const [filter, setFilter] = useState("All"); const [selected, setSelected] = useState<string | null>(null);
  const filters = ["All", "Full-Stack", "Systems", "UI / Creative"];
  const filtered = useMemo(() => projects.filter((project) => `${project.name} ${project.type} ${project.copy} ${project.stack.join(" ")}`.toLowerCase().includes(query.toLowerCase()) && (filter === "All" || project.categories?.includes(filter))), [query, filter]);
  const selectedProject = projects.find((project) => project.name === selected);
  return <section className="portfolio-section projects-section" id="work"><div className="section-heading"><div><p className="section-kicker">01 / SELECTED WORK</p><h2>Things I&apos;m <em>building.</em></h2></div><p className="section-intro">A few active explorations across products, systems, and interfaces. Each one begins with a question worth following.</p></div><div className="work-toolbar"><div className="work-filters" aria-label="Filter projects">{filters.map((item) => <button key={item} onClick={() => setFilter(item)} className={filter === item ? "selected" : ""}>{item}{filter === item && <motion.i layoutId="work-filter"/>}</button>)}</div><label className="work-search"><Search size={15}/><input aria-label="Search work" placeholder="Search projects or technologies" value={query} onChange={(event) => setQuery(event.target.value)}/><kbd>⌘ F</kbd></label></div><motion.div layout className="wide-project-grid">{filtered.map((project, index) => <motion.article layout key={project.name} className={`wide-project ${project.tone}`} aria-label={`${project.name} project`} onPointerMove={(event) => { const rect = event.currentTarget.getBoundingClientRect(); event.currentTarget.style.setProperty("--mx", `${event.clientX - rect.left}px`); event.currentTarget.style.setProperty("--my", `${event.clientY - rect.top}px`); }} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .18 }} transition={{ duration: .38, delay: index * .07 }} whileHover={{ y: -4 }}><div className="wide-project-art" aria-hidden="true"><div className="wide-art-orbit art-one"/><div className="wide-art-orbit art-two"/><div className="wide-art-core">{project.name === "MoneyLens" ? "₹" : "✳"}</div><span className="wide-art-mark">{project.number} / 0{index + 1}</span><span className="wide-art-open"><ArrowUpRight size={17}/></span></div><div className="wide-project-copy"><div className="wide-project-meta"><span>{project.type}</span><span className="wide-status"><i/>{project.status}</span></div><h3>{project.name}<ArrowUpRight size={21}/></h3><p>{project.copy}</p><div className="wide-project-stack">{project.stack.map((tech) => <span key={tech}>{tech}</span>)}</div><div className="project-card-actions"><button className="wide-project-link" onClick={() => setSelected(project.name)}>OPEN CASE STUDY <ArrowRight size={14}/></button><div className="project-external-links"><a href={project.liveUrl} target="_blank" rel="noreferrer" aria-label={`Open ${project.name} live demo`}>Live demo <ArrowUpRight size={13}/></a><a href={project.repoUrl} target="_blank" rel="noreferrer" aria-label={`Open ${project.name} source code on GitHub`}>GitHub <Github size={13}/></a></div></div></div><span className="wide-sheen"/></motion.article>)}{filtered.length === 0 && <div className="work-empty">No project found for that search.</div>}</motion.div><div className="work-bottomline"><span>PROJECTS ARE A WORK IN PROGRESS — MORE SOON</span><span>{filtered.length.toString().padStart(2,"0")} / {projects.length.toString().padStart(2,"0")} FILES</span></div><CaseStudy project={selectedProject} onClose={() => setSelected(null)}/></section>;
}

function CaseStudy({ project, onClose }: { project: (typeof projects)[number] | undefined; onClose: () => void }) {
  return <AnimatePresence>{project && <motion.div className="case-study-backdrop" onClick={onClose} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}><motion.article className="case-study" onClick={(event) => event.stopPropagation()} initial={{ opacity: 0, y: 20, scale: .97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 12, scale: .98 }} transition={{ type: "spring", stiffness: 300, damping: 27 }}><button className="case-study-close" onClick={onClose} aria-label="Close case study">×</button><p className="section-kicker">CASE FILE / {project.number} <span>·</span> {project.status.toUpperCase()}</p><h3>{project.name}</h3><p className="case-study-lead">{project.copy}</p><div className="case-study-info"><div><span>PROJECT TYPE</span><b>{project.type}</b><p>{project.copy}</p></div><div><span>TECHNOLOGIES</span><div className="wide-project-stack">{project.stack.map((tech) => <span key={tech}>{tech}</span>)}</div></div></div><div className="case-study-foot"><span>MOHAK / PROJECT {project.number}</span><div><a href={project.liveUrl} target="_blank" rel="noreferrer">Live demo <ArrowUpRight size={14}/></a><a href={project.repoUrl} target="_blank" rel="noreferrer"><Github size={14}/> Source</a><button onClick={onClose}>Return to work <ArrowRight size={14}/></button></div></div></motion.article></motion.div>}</AnimatePresence>;
}

function AboutSection() {
  return (
    <section className="about-section-wrap" id="about">
      <div className="portfolio-section about-section">
        <div className="about-left">
          <p className="section-kicker">02 / THE PERSON BEHIND THE SCREEN</p>
          <h2>Curious by nature.<br/><em>Intentional</em> by design.</h2>
          <p className="about-body">I&apos;m Mohak, a Computer Science student at KIIT interested in useful web products and intelligent systems. I like turning a technical idea into something clear, useful, and considered.</p>
          <a className="about-contact-link" href={`mailto:${profile.email}`}>A question or an idea? <span>Let&apos;s talk</span> <ArrowUpRight size={16}/></a>
          <div className="about-profile-row">
            <div className="about-portrait-frame">
              <Image className="about-portrait-image" src="/images/mohak-pixel-avatar.png" alt="Pixel art portrait of Mohak wearing headphones and a chrome jacket" width={1254} height={1254} sizes="(max-width: 700px) 240px, 250px"/>
            </div>
            <div className="about-facts">
              <div><span>LOCATION</span><b>{profile.location}</b></div>
              <div><span>DEGREE</span><b>{education.degree}</b></div>
              <div><span>COURSEWORK</span><b>{education.coursework}</b></div>
            </div>
          </div>
          <article className="education-card">
            <div className="education-card-top"><span>EDUCATION</span><span className="education-cgpa">CGPA {education.cgpa}</span></div>
            <h3>{education.institution}</h3>
            <p>{education.degree}</p>
            <div className="education-card-meta"><span>{education.period}</span><span>{education.location}</span></div>
            <div className="education-school-history">
              <span className="education-school-kicker">SCHOOL EDUCATION</span>
              {education.schoolHistory.map((school) => <div className="education-school-row" key={school.level}>
                <div className="education-school-details"><div><b>{school.level}</b><span>{school.board}</span></div><p>{school.institution}</p></div>
                <div className="education-school-result"><b>{school.score}</b><span>{school.period}</span></div>
              </div>)}
            </div>
          </article>
        </div>
        <div className="about-right-stack">
          <div className="toolkit-card">
            <div className="toolkit-heading"><Braces size={18}/><span>MY TOOLKIT</span><span>EDIT IN DATA.TS</span></div>
            {skills.map(([label, value], index) => <motion.div className="toolkit-item" key={label} initial={{ opacity: 0, x: 12 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: index * .06 }}><span>0{index + 1}</span><div><b>{label}</b><p>{value}</p></div><ArrowUpRight size={14}/></motion.div>)}
          </div>
          <div className="credential-card">
            <div className="credential-heading"><span>ACHIEVEMENTS & CERTIFICATIONS</span><span>SELECTED CREDENTIALS</span></div>
            <div className="credential-items">{achievements.map((item) => <div className="credential-item achievement-item" key={item}><span>ACHIEVEMENT</span><b>{item}</b></div>)}{certifications.map((item) => <div className="credential-item" key={item}><span>CERTIFICATION</span><b>{item}</b></div>)}</div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ExperienceSection() {
  return <section className="experience-section-wrap" id="experience"><div className="portfolio-section experience-section"><div className="section-heading"><div><p className="section-kicker">03 / WHERE I&apos;VE CONTRIBUTED</p><h2>Experience, <em>in motion.</em></h2></div><p className="section-intro">Learning through building, collaborating, and showing up for the work.</p></div><div className="experience-list">{experience.map((item, index) => <motion.article className="experience-entry" key={item.org} initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .2 }} transition={{ delay: index * .06 }}><div className="experience-count">0{index + 1}</div><div className="experience-main"><div className="experience-heading"><div><h3>{item.org}</h3><p>{item.role}</p></div><time>{item.date}</time></div><ul>{item.points.map((point) => <li key={point}>{point}</li>)}</ul></div><ArrowUpRight className="experience-arrow" size={18}/></motion.article>)}</div></div></section>;
}

function ContactSection() {
  return <section className="contact-section" id="contact"><div className="contact-inner"><div><p className="section-kicker">04 / OPEN CHANNEL</p><h2>Let&apos;s make<br/>something <em>matter.</em></h2><p>Have a good idea, an interesting problem, or just want to say hello? I&apos;m always up for thoughtful conversations.</p><a href={`mailto:${profile.email}`}>Start a conversation <ArrowUpRight size={18}/></a></div><div className="contact-art"><div className="contact-art-ring ring-alpha"/><div className="contact-art-ring ring-beta"/><div className="contact-art-core"><BrandMark/></div><span>TRANSMIT / IDEA</span><div className="contact-art-node"/></div></div></section>;
}

function TerminalOverlay({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [input, setInput] = useState(""); const [lines, setLines] = useState<{ command: string; output: string[] }[]>([{ command: "welcome", output: ["Mohak workspace shell · portfolio session", "Type 'help' to see available commands."] }]); const inputRef = useRef<HTMLInputElement>(null); const historyRef = useRef<HTMLDivElement>(null);
  useEffect(() => { if (!open) return; const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") onClose(); }; window.addEventListener("keydown", onKey); return () => window.removeEventListener("keydown", onKey); }, [open,onClose]);
  const run = (raw: string) => { const command = raw.trim().toLowerCase(); if (!command) return; const output: Record<string,string[]> = { help: ["help      list commands", "whoami    show profile", "projects  list project files", "skills    print toolkit", "socials   show public links", "clear     clear terminal output"], whoami: [profile.name, profile.role, profile.location], projects: projects.map((project) => `${project.number}  ${project.name} — ${project.status}`), skills: skills.map(([name,value]) => `${name}: ${value}`), socials: [`email     ${profile.email}`, `github    ${profile.github}`, `linkedin  ${profile.linkedin}`] }; if (command === "clear") setLines([]); else setLines((current) => [...current,{ command,output: output[command] ?? [`command not found: ${command}`,"Type 'help' for available commands."] }]); setInput(""); window.setTimeout(() => historyRef.current?.scrollTo({ top: historyRef.current.scrollHeight,behavior: "smooth" }),20); };
  return <AnimatePresence>{open && <motion.div className="terminal-backdrop" onClick={onClose} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}><motion.section className="terminal-window" onClick={(event) => event.stopPropagation()} initial={{ opacity: 0, scale: .94, y: 18 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: .96, y: 12 }} transition={{ type: "spring", stiffness: 280, damping: 25 }}><header><div className="terminal-traffic"><i/><i/><i/></div><span>MOHAK.SHELL — INTERACTIVE SESSION</span><button onClick={onClose} aria-label="Close terminal">×</button></header><div className="terminal-content"><p className="section-kicker">OPTIONAL / FOR THE CURIOUS</p><h2>Terminal <em>session.</em></h2><p className="terminal-hint">Try <code>help</code>, <code>projects</code>, <code>skills</code>, or <code>whoami</code>.</p><div className="terminal-console"><div className="terminal-output-area" ref={historyRef}>{lines.map((line,index) => <div className="terminal-line" key={`${line.command}-${index}`}><p><b>mohak@workspace</b> <i>~</i> % {line.command}</p>{line.output.map((text) => <p className="terminal-result" key={text}>{text}</p>)}</div>)}</div><form onSubmit={(event) => { event.preventDefault(); run(input); }}><span>mohak@workspace <i>~</i> %</span><input ref={inputRef} autoFocus value={input} onChange={(event) => setInput(event.target.value)} aria-label="Terminal command" autoComplete="off" spellCheck={false}/><button aria-label="Run terminal command"><Send size={14}/></button></form></div><div className="terminal-quick">{["help","whoami","projects","skills","socials","clear"].map((command) => <button key={command} onClick={() => run(command)}>{command}</button>)}</div></div></motion.section></motion.div>}</AnimatePresence>;
}

function QuickLauncher({ open, onClose, onTerminal }: { open: boolean; onClose: () => void; onTerminal: () => void }) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const items = useMemo(() => [...navItems.map((item) => ({ label: item.label, detail: `Navigate to ${item.label.toLowerCase()}`, href: `#${item.id}`, kind: "section" as const })), { label: "Terminal", detail: "Open an interactive command line", href: "", kind: "terminal" as const }].filter((item) => `${item.label} ${item.detail}`.toLowerCase().includes(query.toLowerCase())), [query]);
  useEffect(() => { if (open) { setQuery(""); window.setTimeout(() => inputRef.current?.focus(), 30); } }, [open]);
  const activate = (item: (typeof items)[number]) => { onClose(); if (item.kind === "terminal") { onTerminal(); return; } document.querySelector(item.href)?.scrollIntoView({ behavior: "smooth" }); };
  return <AnimatePresence>{open && <motion.div className="launcher-backdrop" onClick={onClose} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}><motion.div className="quick-launcher" role="dialog" aria-modal="true" aria-label="Quick launcher" onClick={(event) => event.stopPropagation()} initial={{ opacity: 0, y: -14, scale: .97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -8, scale: .98 }} transition={{ type: "spring", stiffness: 330, damping: 26 }}><label><Search size={18}/><input ref={inputRef} value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search sections and actions…" aria-label="Search sections and actions"/><kbd>ESC</kbd></label><div className="launcher-results">{items.map((item, index) => <button key={item.label} onClick={() => activate(item)}><span className="launcher-icon">{item.kind === "terminal" ? <TerminalSquare size={16}/> : <ArrowUpRight size={15}/>}</span><span><b>{item.label}</b><small>{item.detail}</small></span><kbd>{index === 0 ? "↵" : ""}</kbd></button>)}{items.length === 0 && <p>No matching actions.</p>}</div><footer><span>QUICK NAVIGATION</span><span><Command size={11}/> K TO SEARCH</span></footer></motion.div></motion.div>}</AnimatePresence>;
}

function BrandMark() { return <svg className="portfolio-mark" viewBox="0 0 32 32" fill="none" aria-hidden="true"><text x="16" y="22" textAnchor="middle" fill="currentColor" fontFamily="Space Grotesk, Inter, sans-serif" fontSize="18" fontWeight="700" letterSpacing="-2.2">MB</text></svg>; }
