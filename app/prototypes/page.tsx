"use client";

import { AnimatePresence, motion } from "motion/react";
import { ArrowDownRight, ArrowUpRight, Command, Grid2X2, Layers3, Orbit, Search, X } from "lucide-react";
import { useMemo, useState } from "react";
import { projects } from "../data";
import "./prototypes.css";

const concepts = [
  { id: "workspace", number: "01", name: "Workspace", note: "A personal OS. Open what you need." },
  { id: "orbit", number: "02", name: "Orbit", note: "A spatial index of ideas and work." },
  { id: "signal", number: "03", name: "Signal board", note: "A living dashboard, made to scan." },
] as const;
type Concept = (typeof concepts)[number]["id"];

export default function PrototypesPage() {
  const [active, setActive] = useState<Concept>("workspace");
  const current = concepts.find((item) => item.id === active)!;
  return (
    <main className="prototype-page">
      <header className="prototype-intro">
        <a href="/" className="prototype-back">← Back to current site</a>
        <div className="prototype-heading-row">
          <div><p className="prototype-kicker">INTERACTION STUDIES / 2026</p><h1>Portfolio, reimagined<span>✳</span></h1></div>
          <p className="prototype-intro-copy">Three ways to explore the same work.<br />Pick a direction, then try the interface.</p>
        </div>
        <nav className="concept-tabs" aria-label="Choose a prototype">
          {concepts.map((concept) => <button key={concept.id} onClick={() => setActive(concept.id)} className={active === concept.id ? "concept-tab is-active" : "concept-tab"} aria-pressed={active === concept.id}><span>{concept.number}</span>{concept.name}</button>)}
        </nav>
      </header>

      <AnimatePresence mode="wait">
        <motion.section key={active} className={`prototype-stage prototype-${active}`} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: .24 }}>
          <div className="prototype-stage-label"><span>{current.number} / 03</span><strong>{current.note}</strong><span>INTERACTIVE MOCKUP</span></div>
          {active === "workspace" && <Workspace />}
          {active === "orbit" && <OrbitConcept />}
          {active === "signal" && <SignalBoard />}
        </motion.section>
      </AnimatePresence>
      <footer className="prototype-footer"><span>MOHAK BHATTACHARYA / CONCEPT EXPLORATION</span><span>Try the tabs, windows, and controls above ↗</span></footer>
    </main>
  );
}

function Workspace() {
  const [open, setOpen] = useState("welcome");
  const panel = open === "welcome" ? null : projects.find((item) => item.name === open);
  const shortcuts = [{ id: "MoneyLens", label: "MoneyLens", mark: "₹", color: "lilac" }, { id: "SnapClass", label: "SnapClass", mark: "✳", color: "lime" }, { id: "About", label: "About me", mark: "MB", color: "silver" }];
  return <div className="workspace-screen">
    <div className="workspace-top"><div className="traffic"><i/><i/><i/></div><span>MOHAK / PORTFOLIO</span><span className="workspace-top-right">KOLKATA, IN&nbsp; · &nbsp;AVAILABLE FOR WORK</span></div>
    <aside className="workspace-rail"><div className="workspace-monogram">MB<span>.</span></div><button className="rail-button selected" title="Home"><Grid2X2 size={17}/></button><button className="rail-button" title="Projects" onClick={() => setOpen("MoneyLens")}><Layers3 size={17}/></button><button className="rail-button" title="Explore orbit" onClick={() => setOpen("SnapClass")}><Orbit size={17}/></button><span className="rail-bottom">MB / 26</span></aside>
    <div className="workspace-canvas">
      <div className="workspace-welcome"><div><p className="proto-mono">PERSONAL WORKSPACE&nbsp; / &nbsp;01</p><h2>Hi, I&apos;m Mohak<span>.</span><br/><em>I build things that think.</em></h2><p>Computer science student, product builder, and curious systems thinker based in Kolkata.</p><button className="workspace-cta" onClick={() => setOpen("MoneyLens")}>Open selected work <ArrowDownRight size={15}/></button></div><div className="workspace-hero-art"><div className="workspace-chrome-ball"/><div className="workspace-art-ring ring-one"/><div className="workspace-art-ring ring-two"/><span>IDEA<br/>→ THING</span></div></div>
      <div className="workspace-shortcut-row">{shortcuts.map((shortcut) => <button className="workspace-shortcut" key={shortcut.id} onClick={() => setOpen(shortcut.id)}><span className={`shortcut-icon ${shortcut.color}`}>{shortcut.mark}</span><span>{shortcut.label}</span><ArrowUpRight size={13}/></button>)}</div>
      <div className="workspace-bottom"><span>01 — SELECTED WORK</span><span>CLICK A TILE TO EXPLORE</span><span>MORE BELOW ↘</span></div>
    </div>
    <AnimatePresence>{panel && <motion.div className="workspace-window" initial={{ opacity: 0, scale: .94, y: 16 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: .96 }}><div className="window-title"><div className="traffic"><i/><i/><i/></div><span>{panel.name} / PROJECT FILE</span><button onClick={() => setOpen("welcome")} aria-label="Close project window"><X size={15}/></button></div><div className="window-body"><span className="proto-mono">{panel.type}</span><h3>{panel.name}</h3><p>{panel.copy}</p><div>{panel.stack.map((tag) => <span className="window-tag" key={tag}>{tag}</span>)}</div><a href="#" onClick={(event) => event.preventDefault()}>Project details <ArrowUpRight size={14}/></a></div></motion.div>}</AnimatePresence>
    <div className="workspace-dock">{shortcuts.map((shortcut) => <button key={shortcut.id} onClick={() => setOpen(shortcut.id)} title={shortcut.label} aria-label={`Open ${shortcut.label}`}><span className={`shortcut-icon ${shortcut.color}`}>{shortcut.mark}</span></button>)}</div>
  </div>;
}

function OrbitConcept() {
  const [selected, setSelected] = useState("Core");
  const orbitItems = [{ name: "MoneyLens", x: "13%", y: "20%", mark: "₹", color: "lilac" }, { name: "SnapClass", x: "76%", y: "15%", mark: "✳", color: "lime" }, { name: "Experience", x: "78%", y: "72%", mark: "↗", color: "silver" }, { name: "About", x: "12%", y: "72%", mark: "MB", color: "rose" }];
  const detail = useMemo(() => projects.find((p) => p.name === selected), [selected]);
  return <div className="orbit-screen"><div className="orbit-head"><div><span className="proto-mono">A MAP OF WHAT I&apos;M MAKING</span><h2>Ideas in <em>orbit.</em></h2></div><p>Choose a node.<br/>See where it leads.</p></div><div className="orbit-map"><div className="orbit-track orbit-track-a"/><div className="orbit-track orbit-track-b"/><div className="orbit-core"><span>MB</span><small>BUILDING<br/>WITH INTENT</small></div><span className="orbit-tag tag-a">DESIGN × CODE</span><span className="orbit-tag tag-b">LEARN / MAKE / REPEAT</span>{orbitItems.map((item) => <button key={item.name} className={`orbit-node node-${item.color} ${selected === item.name ? "node-selected" : ""}`} style={{ left: item.x, top: item.y }} onClick={() => setSelected(item.name)}><b>{item.mark}</b><span>{item.name}</span></button>)}<AnimatePresence mode="wait"><motion.div key={selected} className="orbit-detail" initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -6 }}><span className="proto-mono">{detail ? detail.type : "ABOUT / THE BUILDER"}</span><h3>{selected}</h3><p>{detail?.copy ?? "Curious by nature. Intentional by design. Studying computer science at KIIT."}</p><button onClick={() => setSelected(selected === "MoneyLens" ? "SnapClass" : "MoneyLens")}>Explore another node <ArrowUpRight size={14}/></button></motion.div></AnimatePresence></div><div className="orbit-hint"><span>CHOOSE A NODE / CLICK TO OPEN</span><span>04 NODES &nbsp; • &nbsp; 02 ACTIVE PROJECTS</span></div></div>;
}

function SignalBoard() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("All signals");
  const [focus, setFocus] = useState<string | null>(null);
  const filtered = projects.filter((p) => `${p.name} ${p.type} ${p.copy} ${p.stack.join(" ")}`.toLowerCase().includes(query.toLowerCase()) && (filter === "All signals" || (filter === "In progress" ? p.status === "In progress" : p.status !== "In progress")));
  return <div className="signal-screen"><aside className="signal-sidebar"><div className="signal-brand">MB<span>.</span><small>WORKSPACE / 26</small></div><p className="proto-mono">NAVIGATE</p>{["All signals", "In progress", "Archive"].map((item) => <button key={item} className={filter === item ? "signal-filter active" : "signal-filter"} onClick={() => setFilter(item)}><span className="filter-dot"/>{item}<span>{item === "All signals" ? "04" : item === "In progress" ? "01" : "03"}</span></button>)}<div className="signal-side-note"><span>STATUS</span><b><i/> Open to interesting work</b><span>KOLKATA, INDIA</span></div></aside><div className="signal-main"><header className="signal-top"><span className="proto-mono">INDEX / PROJECTS</span><button className="signal-command" onClick={() => document.getElementById("signal-search")?.focus()}><Command size={13}/> Search <kbd>⌘ K</kbd></button></header><div className="signal-title"><div><p className="proto-mono">SELECTED OUTPUT / {filtered.length.toString().padStart(2,"0")}</p><h2>Things in<br/><em>progress.</em></h2></div><p>A live index of projects,<br/>experiments, and side quests.</p></div><label className="signal-search"><Search size={17}/><input id="signal-search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search projects, tools, ideas…"/><kbd>↵</kbd></label><div className="signal-grid">{filtered.map((project, index) => <motion.button layout key={project.name} className={`signal-card ${index === 0 ? "signal-card-featured" : ""}`} onClick={() => setFocus(project.name)}><div className="signal-card-top"><span>{project.number} / {project.status.toUpperCase()}</span><ArrowUpRight size={16}/></div><div className={`signal-art ${project.tone}`}><span>{project.name === "MoneyLens" ? "₹" : "✳"}</span><div className="signal-art-lines"/></div><div className="signal-card-content"><span className="proto-mono">{project.type}</span><h3>{project.name}</h3><p>{project.copy}</p><div>{project.stack.slice(0,3).map((tag) => <span key={tag}>{tag}</span>)}</div></div></motion.button>)}{filtered.length === 0 && <p className="signal-empty">No matching signals. Try another search.</p>}</div><footer className="signal-bottom"><span>LIVE INDEX / UPDATED WHEN I BUILD</span><span>SCROLL TO DISCOVER MORE ABOUT ME ↓</span></footer></div><AnimatePresence>{focus && <motion.div className="signal-modal-backdrop" onClick={() => setFocus(null)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}><motion.div className="signal-modal" onClick={(event) => event.stopPropagation()} initial={{ opacity: 0, scale: .96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: .97 }}><button className="signal-modal-close" onClick={() => setFocus(null)}><X size={16}/></button><span className="proto-mono">PROJECT FILE / {projects.find((p) => p.name === focus)?.number}</span><h3>{focus}</h3><p>{projects.find((p) => p.name === focus)?.copy}</p><div>{projects.find((p) => p.name === focus)?.stack.map((tag) => <span className="window-tag" key={tag}>{tag}</span>)}</div></motion.div></motion.div>}</AnimatePresence></div>;
}
