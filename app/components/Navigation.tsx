"use client";

import { motion } from "motion/react";
import { ArrowUpRight, BriefcaseBusiness, House, Mail, UserRound } from "lucide-react";
import { profile } from "../data";

const dockItems = [
  { label: "Home", href: "#top", Icon: House },
  { label: "Selected work", href: "#work", Icon: BriefcaseBusiness },
  { label: "About", href: "#about", Icon: UserRound },
  { label: "Contact", href: "#contact", Icon: Mail },
];

export function Navigation() {
  return (
    <>
      <header className="mac-menubar" aria-label="Portfolio navigation">
        <a className="mac-brand" href="#top" aria-label="Mohak Bhattacharya, home">MB<span>.</span></a>
        <nav className="mac-links" aria-label="Main navigation">
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a className="mac-contact" href={`mailto:${profile.email}`}>Say hello <ArrowUpRight size={13} /></a>
        </nav>
      </header>

      <nav className="mac-dock" aria-label="Quick navigation">
        {dockItems.map(({ label, href, Icon }, index) => (
          <motion.a
            key={label}
            className="dock-item"
            href={href}
            aria-label={label}
            title={label}
            initial={{ opacity: 0, y: 16, scale: 0.85 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 0.16 + index * 0.07, type: "spring", stiffness: 350, damping: 23 }}
            whileHover={{ y: -8, scale: 1.13 }}
            whileTap={{ scale: 0.94 }}
          >
            <Icon size={19} strokeWidth={1.8} />
            <span className="dock-tooltip">{label}</span>
          </motion.a>
        ))}
      </nav>
    </>
  );
}
