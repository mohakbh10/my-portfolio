"use client";

import { AnimatePresence, motion, MotionConfig, useReducedMotion, useScroll, useSpring } from "motion/react";
import {
  ArrowDownRight, ArrowRight, ArrowUpRight, AudioLines, Braces, BriefcaseBusiness,
  Command, Github, Layers3, Mail, Orbit, Search, Send, TerminalSquare, UserRound,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { experience, profile, projects, skills } from "../data";
import "./workspace-os.css";

type ViewId = "projects" | "about" | "orbit" | "terminal" | "contact";
const views: { id: ViewId; label: string; short: string; Icon: typeof UserRound; number: string }[] = [
  { id: "projects", label: "Projects", short: "Work", Icon: BriefcaseBusiness, number: "01" },
  { id: "about", label: "About", short: "Profile", Icon: UserRound, number: "02" },
  { id: "orbit", label: "Orbit map", short: "Systems", Icon: Orbit, number: "03" },
  { id: "terminal", label: "Terminal", short: "CLI", Icon: TerminalSquare, number: "04" },
  { id: "contact", label: "Contact", short: "Connect", Icon: Mail, number: "05" },
];

export function WorkspaceOS() {
  const [active, setActive] = useState<ViewId>("projects");
  const [direction, setDirection] = useState(1);
  const [ambient, setAmbient] = useState(true);
  const [clock, setClock] = useState("");
  const reducedMotion = useReducedMotion();
  const rootRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: rootRef });
  const progress = useSpring(scrollYProgress, { stiffness: 110, damping: 28, skipInitialAnimation: true });

  useEffect(() => {
    const update = () => setClock(new Intl.DateTimeFormat(undefined, { weekday: "short", month: "short", day: "numeric", hour: "numeric", minute: "2-digit" }).format(new Date()));
    update(); const timer = window.setInterval(update, 15000); return () => window.clearInterval(timer);
  }, []);

  const selectView = (next: ViewId) => {
    if (next === active) return;
    const currentIndex = views.findIndex((view) => view.id === active);
    const nextIndex = views.findIndex((view) => view.id === next);
    setDirection(nextIndex >= currentIndex ? 1 : -1);
    setActive(next);
  };

  return <MotionConfig reducedMotion="user" transition={{ type: "spring", stiffness: 280, damping: 28 }}>
    <main ref={rootRef} className={`os-root focus-os ${ambient ? "ambient-on" : "ambient-off"}`}>
      <div className="os-noise" aria-hidden="true" />
      <motion.div className="os-scroll-progress" style={{ scaleX: progress }} />
      <header className="focus-menubar">
        <a className="focus-brand" href="#top" aria-label="Mohak Bhattacharya home"><BrandMark/><span>MOHAK</span></a>
        <div className="focus-menubar-center"><span>PERSONAL WORKSPACE</span><i>/</i><b>{views.find((view) => view.id === active)?.label.toUpperCase()}</b></div>
        <div className="focus-menubar-right"><button className={`focus-sheen ${ambient ? "on" : ""}`} onClick={() => setAmbient((value) => !value)} aria-label={ambient ? "Turn ambient sheen off" : "Turn ambient sheen on"} title="Toggle ambient sheen"><AudioLines size={15}/></button><span>{clock || "LOCAL TIME"}</span><span className="focus-system-dot"/></div>
      </header>

      <div className="focus-layout" id="top">
        <section className="focus-intro">
          <div className="focus-intro-main"><p className="focus-kicker"><span className="focus-live-dot"/> COMPUTER SCIENCE / BUILDER / KOLKATA</p><h1>Ideas into<br/><em>interfaces.</em></h1><p className="focus-intro-copy">I&apos;m Mohak — building thoughtful software, exploring intelligent systems, and making ambitious ideas feel tangible.</p></div>
          <div className="focus-intro-aside"><div className="focus-orbit-emblem"><div className="emblem-orbit orbit-a"/><div className="emblem-orbit orbit-b"/><div className="emblem-core"><BrandMark/></div><span className="emblem-label">THINK / BUILD / ITERATE</span></div><span className="focus-intro-index">WORKSPACE INDEX <b>26—01</b></span></div>
        </section>

        <nav className="focus-appbar" aria-label="Workspace views" role="tablist">
          <div className="focus-appbar-label"><Command size={13}/><span>APPS</span></div>
          {views.map(({ id, label, short, Icon, number }) => <button key={id} role="tab" aria-selected={active === id} className={`focus-tab ${active === id ? "selected" : ""}`} onClick={() => selectView(id)}><Icon className="focus-tab-icon" size={15} strokeWidth={1.7}/><span className="focus-tab-label">{label}</span><span className="focus-tab-short">{short}</span><span className="focus-tab-number">{number}</span>{active === id && <motion.i className="focus-tab-indicator" layoutId="focus-tab-indicator" transition={{ type: "spring", stiffness: 360, damping: 30 }}/>}</button>)}
          <a className="focus-appbar-github" href={profile.github} target="_blank" rel="noreferrer" aria-label="Open GitHub"><Github size={15}/><span>GITHUB</span><ArrowUpRight size={12}/></a>
        </nav>

        <section className="focus-panel" aria-label={`${views.find((view) => view.id === active)?.label} workspace`}>
          <div className="focus-panel-topline"><div className="focus-panel-controls"><i/><i/><i/></div><span className="focus-panel-path"><span>MOHAK.OS</span><b>/</b>{views.find((view) => view.id === active)?.label.toUpperCase()}<b>/</b>WORKSPACE</span><span className="focus-panel-meta">SECURE LOCAL SESSION <span>✳</span></span></div>
          <div className="focus-panel-body">
            <AnimatePresence mode="wait" initial={false} custom={direction}>
              <motion.div key={active} className={`focus-view focus-view-${active}`} custom={direction}
                initial={{ opacity: 0, x: reducedMotion ? 0 : direction * 18, filter: reducedMotion ? "blur(0px)" : "blur(5px)" }}
                animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, x: reducedMotion ? 0 : -direction * 14, filter: reducedMotion ? "blur(0px)" : "blur(4px)" }}
                transition={{ duration: reducedMotion ? .12 : .24, ease: [0.22, 1, 0.36, 1] }}>
                {active === "projects" ? <ProjectsApp/> : active === "about" ? <AboutApp/> : active === "orbit" ? <OrbitApp/> : active === "terminal" ? <TerminalApp/> : <ContactApp/>}
              </motion.div>
            </AnimatePresence>
          </div>
          <footer className="focus-panel-footer"><span><i/> ALL SYSTEMS NOMINAL</span><span>DESIGNED & BUILT BY MOHAK</span><span>EST. 2026</span></footer>
        </section>
        <footer className="focus-page-footer"><span>INDEPENDENT THINKING / INTENTIONAL BUILDING</span><span>USE THE APP BAR TO EXPLORE <ArrowDownRight size={12}/></span></footer>
      </div>
    </main>
  </MotionConfig>;
}

function ProjectsApp() {
  const [query, setQuery] = useState(""); const [category, setCategory] = useState("All"); const [selected, setSelected] = useState<string | null>(null);
  const categories = ["All", "Full-Stack", "Systems", "UI / Creative"];
  const items = useMemo(() => projects.filter((project) => `${project.name} ${project.type} ${project.copy} ${project.stack.join(" ")}`.toLowerCase().includes(query.toLowerCase()) && (category === "All" || project.categories?.includes(category))), [query, category]);
  const detail = projects.find((project) => project.name === selected);
  return <div className="projects-app">
    <div className="focus-view-heading"><div><p className="view-kicker">01 / SELECTED WORK</p><h2>Things I&apos;m <em>building.</em></h2><p className="view-subtitle">A few active explorations across products, systems, and interfaces.</p></div><div className="projects-count"><span>PROJECT FILES</span><b>{items.length.toString().padStart(2,"0")}</b><i>/</i><span>{projects.length.toString().padStart(2,"0")}</span></div></div>
    <div className="projects-toolbar"><div className="projects-category-tabs" aria-label="Filter by project category">{categories.map((item) => <button key={item} className={category === item ? "active" : ""} onClick={() => setCategory(item)}>{item}{category === item && <motion.i layoutId="category-indicator"/>}</button>)}</div><label className="focus-search"><Search size={15}/><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Find a project or technology…" aria-label="Find a project or technology"/><kbd>⌘ F</kbd></label></div>
    <div className="focus-project-grid">{items.map((project, index) => <motion.button layout key={project.name} className={`focus-project-card ${project.tone}`} onClick={() => setSelected(project.name)} onPointerMove={(event) => { const rect = event.currentTarget.getBoundingClientRect(); event.currentTarget.style.setProperty("--mx", `${event.clientX - rect.left}px`); event.currentTarget.style.setProperty("--my", `${event.clientY - rect.top}px`); }} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * .055 }} whileHover={{ y: -4 }} whileTap={{ scale: .99 }}><div className="focus-project-art"><div className="project-art-orbit art-orbit-one"/><div className="project-art-orbit art-orbit-two"/><span>{project.name === "MoneyLens" ? "₹" : "✳"}</span><div className="project-art-glint"/></div><div className="focus-project-info"><div className="focus-project-meta"><span>{project.number} / {project.type}</span><span className="project-status-pill"><i/>{project.status}</span></div><h3>{project.name}<ArrowUpRight size={18}/></h3><p>{project.copy}</p><div className="focus-project-tags">{project.stack.map((tag) => <span key={tag}>{tag}</span>)}</div></div><span className="project-card-sheen"/></motion.button>)}{items.length === 0 && <div className="focus-empty"><Search size={18}/><span>No project matches. Try another search.</span></div>}</div>
    <div className="focus-project-foot"><span>SELECT A FILE TO OPEN ITS CASE STUDY</span><span>FILTERS UPDATE IN PLACE <i>↗</i></span></div>
    <AnimatePresence>{detail && <motion.div className="focus-case-overlay" onClick={() => setSelected(null)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}><motion.article className="focus-case-modal" onClick={(event) => event.stopPropagation()} initial={{ opacity: 0, y: 20, scale: .97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 10, scale: .98 }} transition={{ type: "spring", stiffness: 300, damping: 25 }}><button className="focus-case-close" aria-label="Close case study" onClick={() => setSelected(null)}>×</button><p className="view-kicker">CASE FILE / {detail.number} <span>·</span> {detail.status.toUpperCase()}</p><h3>{detail.name}</h3><p className="focus-case-description">{detail.copy}</p><div className="focus-case-columns"><div><span>OVERVIEW</span><p>{detail.type.toLowerCase()} built with a focus on clarity, reliable workflows, and useful feedback. The project is in progress; this case file can grow as more implementation details are ready.</p></div><div><span>TECH STACK</span><div className="focus-project-tags">{detail.stack.map((tag) => <span key={tag}>{tag}</span>)}</div></div></div><div className="focus-case-bottom"><span>MOHAK / PROJECT FILE {detail.number}</span><button onClick={() => setSelected(null)}>Return to projects <ArrowRight size={14}/></button></div></motion.article></motion.div>}</AnimatePresence>
  </div>;
}

function AboutApp() {
  return <div className="about-app focus-about"><div className="about-profile"><div className="about-profile-top"><span className="view-kicker">02 / PROFILE</span><span className="focus-availability"><i/> OPEN TO INTERESTING WORK</span></div><div className="about-profile-mark"><BrandMark/></div><h2>Mohak<br/><em>Bhattacharya</em></h2><p className="about-role">{profile.role}</p><p className="about-intro">I enjoy making complex ideas feel clear, useful, and a little unexpected. I&apos;m studying computer science and building at the intersection of software, product, and intelligent systems.</p><div className="about-profile-facts"><div><span>BASED IN</span><b>{profile.location}</b></div><div><span>FOCUS</span><b>PRODUCT / SYSTEMS / AI</b></div><div><span>EDUCATION</span><b>B.TECH · COMPUTER SCIENCE · KIIT</b></div></div></div><div className="about-detail-column"><div className="about-toolkit"><div className="about-section-label"><Braces size={15}/><span>TOOLKIT</span><span>01—05</span></div>{skills.map(([label, value], index) => <motion.div layout className="toolkit-row" key={label} initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: index * .045 }}><span className="toolkit-index">0{index + 1}</span><div><b>{label}</b><p>{value}</p></div></motion.div>)}</div><div className="about-experience"><div className="about-section-label"><Layers3 size={14}/><span>EXPERIENCE</span><span>SELECTED</span></div>{experience.map((item) => <article key={item.org}><div><b>{item.org}</b><span>{item.date}</span></div><p>{item.role}</p></article>)}</div></div></div>;
}

function OrbitApp() {
  const [active, setActive] = useState("Core");
  const nodes = [{ name: "MoneyLens", x: "17%", y: "22%", symbol: "₹", tone: "lilac", copy: projects[0]?.copy ?? "Finance product and full-stack application." }, { name: "SnapClass", x: "78%", y: "24%", symbol: "✳", tone: "lime", copy: projects[1]?.copy ?? "AI attendance system." }, { name: "AI / ML", x: "75%", y: "76%", symbol: "AI", tone: "silver", copy: skills.find(([name]) => name === "AI / ML")?.[1] ?? "Machine learning toolkit." }, { name: "Web stack", x: "18%", y: "76%", symbol: "</>", tone: "silver", copy: skills.find(([name]) => name === "Web & APIs")?.[1] ?? "Web and API technologies." }];
  const selected = nodes.find((node) => node.name === active);
  return <div className="orbit-app focus-orbit"><div className="focus-view-heading"><div><p className="view-kicker">03 / SYSTEM MAP</p><h2>Connected <em>thinking.</em></h2><p className="view-subtitle">Projects, tools, and ideas in one small universe. Select a node to inspect it.</p></div><div className="orbit-key"><span><i/> PROJECT</span><span><i/> TECHNOLOGY</span></div></div><div className="focus-orbit-canvas"><div className="focus-orbit-ring focus-ring-a"/><div className="focus-orbit-ring focus-ring-b"/><div className="focus-orbit-ring focus-ring-c"/><motion.button className="focus-orbit-core" onClick={() => setActive("Core")} whileHover={{ scale: 1.05 }}><BrandMark/><span>MOHAK / CORE</span></motion.button>{nodes.map((node, index) => <motion.button key={node.name} className={`focus-orbit-node ${node.tone} ${active === node.name ? "active" : ""}`} style={{ left: node.x, top: node.y }} onClick={() => setActive(node.name)} whileHover={{ scale: 1.07, y: -3 }} whileTap={{ scale: .96 }} initial={{ opacity: 0, scale: .85 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: index * .07, type: "spring", stiffness: 280, damping: 24 }}><span className="orbit-node-icon">{node.symbol}</span><span className="orbit-node-label">{node.name}</span></motion.button>)}<AnimatePresence mode="wait"><motion.aside key={active} className="focus-orbit-info" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -5 }}><span className="view-kicker">NODE / {active.toUpperCase()}</span><p>{selected?.copy ?? "A map of the projects, systems, and tools shaping how I build."}</p><div><span>SELECTED NODE</span><b>{active}</b></div></motion.aside></AnimatePresence><span className="orbit-coordinate orbit-coordinate-a">FIG 01 / INTERDEPENDENCIES</span><span className="orbit-coordinate orbit-coordinate-b">MAP SCALE / CONCEPTUAL</span></div><div className="focus-orbit-caption"><span>FOCUS A NODE TO TRACE THE SYSTEM</span><span>PROJECTS ↔ TOOLS ↔ IDEAS</span></div></div>;
}

function TerminalApp() {
  const [input, setInput] = useState(""); const [lines, setLines] = useState<{ command: string; output: string[] }[]>([{ command: "welcome", output: ["Mohak workspace shell · portfolio session", "Type 'help' to see commands."] }]); const inputRef = useRef<HTMLInputElement>(null); const historyRef = useRef<HTMLDivElement>(null);
  const run = (raw: string) => { const command = raw.trim().toLowerCase(); if (!command) return; const responses: Record<string, string[]> = { help: ["help      list commands", "whoami    show profile", "projects  list active project files", "skills    print toolkit", "socials   show public links", "clear     clear terminal output"], whoami: [profile.name, profile.role, profile.location], projects: projects.map((project) => `${project.number}  ${project.name} — ${project.status}`), skills: skills.map(([name, value]) => `${name}: ${value}`), socials: [`email     ${profile.email}`, `github    ${profile.github}`, `linkedin  ${profile.linkedin}`] };
    if (command === "clear") setLines([]); else setLines((current) => [...current, { command, output: responses[command] ?? [`command not found: ${command}`, "Type 'help' for available commands."] }]); setInput(""); window.setTimeout(() => historyRef.current?.scrollTo({ top: historyRef.current.scrollHeight, behavior: "smooth" }), 20);
  };
  return <div className="terminal-app focus-terminal"><div className="terminal-welcome"><div><p className="view-kicker">04 / INTERACTIVE SHELL</p><h2>Talk to the <em>workspace.</em></h2><p>Try a command, or tap one of the quick actions below.</p></div><div className="terminal-live"><span/><span/><span/> LIVE SESSION</div></div><div className="focus-terminal-console" onClick={() => inputRef.current?.focus()}><div className="terminal-console-head"><TerminalSquare size={14}/><span>MOHAK.SHELL</span><span>zsh — portfolio session</span></div><div className="terminal-history" ref={historyRef}>{lines.map((line, index) => <div className="terminal-entry" key={`${line.command}-${index}`}><p><b>mohak@workspace</b><i> ~</i> % {line.command}</p>{line.output.map((text) => <p className="terminal-output" key={text}>{text}</p>)}</div>)}</div><form className="terminal-input-row" onSubmit={(event) => { event.preventDefault(); run(input); }}><span>mohak@workspace <i>~</i> %</span><input ref={inputRef} value={input} onChange={(event) => setInput(event.target.value)} aria-label="Terminal command" autoComplete="off" spellCheck={false}/><button aria-label="Run command"><Send size={14}/></button></form></div><div className="terminal-quick"><span>QUICK COMMANDS</span>{["help", "whoami", "projects", "skills", "socials", "clear"].map((command) => <motion.button key={command} onClick={() => run(command)} whileHover={{ y: -2 }} whileTap={{ scale: .97 }}>{command}</motion.button>)}</div></div>;
}

function ContactApp() {
  return <div className="contact-app focus-contact"><div><p className="view-kicker">05 / OPEN CHANNEL</p><h2>Good ideas<br/><em>start somewhere.</em></h2><p className="contact-copy">Have a project, a question, or an interesting problem to think through? Send me a note and let&apos;s see where it goes.</p><a className="focus-email-link" href={`mailto:${profile.email}`}><Mail size={17}/><span>{profile.email}</span><ArrowUpRight size={16}/></a><div className="contact-facts"><div><span>LOCATION</span><b>{profile.location}</b></div><div><span>RESPONSE</span><b>WHEN I&apos;M BACK AT MY DESK</b></div></div></div><div className="contact-visual"><div className="contact-orbit contact-orbit-one"/><div className="contact-orbit contact-orbit-two"/><div className="contact-core"><BrandMark/></div><span>TRANSMIT / IDEA</span><div className="contact-signal signal-one"/><div className="contact-signal signal-two"/></div></div>;
}

function BrandMark() { return <svg className="focus-brand-mark" viewBox="0 0 32 32" fill="none" aria-hidden="true"><text x="16" y="22" textAnchor="middle" fill="currentColor" fontFamily="Space Grotesk, Inter, sans-serif" fontSize="18" fontWeight="700" letterSpacing="-2.2">MB</text></svg>; }
