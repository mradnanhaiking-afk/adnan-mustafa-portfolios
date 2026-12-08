"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowUpRight,
  ArrowRight,
  Instagram,
  Github,
  Linkedin,
  Mail,
  ExternalLink,
  X,
} from "lucide-react";

type EliasProps = {
  portrait?: string;
  className?: string;
};

const PROFILE = {
  name: "ADNAN",
  surname: "MUSTAFA",
  email: "mradnanmustafa9@gmail.com",
  location: "Hazaribagh, India",
  roles: ["FREELANCER", "GRAPHIC DESIGNER", "CREATIVE THINKER"],
  description:
    "I turn ideas into meaningful digital experiences through design, creativity and technology.",
  github: "https://github.com/mradnanhaiking-afk",
  instagram: "https://instagram.com/",
  linkedin: "https://linkedin.com/",
  fiverr: "https://www.fiverr.com/users/mradnan7284/portfolio/",
};

const projects = [
  {
    number: "01",
    title: "ARCHBUILD",
    category: "Architecture & Construction",
    description:
      "A premium digital experience for an architecture and construction brand.",
    color: "#c8a77b",
  },
  {
    number: "02",
    title: "NS CREDIT",
    category: "Finance & Consultancy",
    description:
      "A modern digital presence focused on trust, clarity and customer experience.",
    color: "#b4a58c",
  },
  {
    number: "03",
    title: "CREATIVE WORKS",
    category: "Graphic Design",
    description:
      "Visual concepts, creative compositions and digital design experiments.",
    color: "#a9a29b",
  },
];

export default function Elias({
  portrait,
  className = "",
}: EliasProps) {
  const [activeProject, setActiveProject] = useState(0);
  const [bookOpen, setBookOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const project = projects[activeProject];

  return (
    <main className={`adnan-site ${className}`}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Inter:wght@400;500;600;700;800;900&display=swap');

        * {
          box-sizing: border-box;
        }

        .adnan-site {
          --page: #f5f2ed;
          --ink: #171513;
          --muted: #77716a;
          --accent: #e94d30;
          --paper: #e9e2d8;
          background: var(--page);
          color: var(--ink);
          min-height: 100vh;
          overflow: hidden;
          font-family: 'DM Sans', sans-serif;
        }

        .adnan-site a {
          color: inherit;
          text-decoration: none;
        }

        .adnan-wrap {
          width: min(1440px, calc(100% - 80px));
          margin: auto;
        }

        .adnan-nav {
          height: 90px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-bottom: 1px solid rgba(23,21,19,.12);
          position: relative;
          z-index: 20;
        }

        .adnan-logo {
          font-family: 'Inter', sans-serif;
          font-size: 25px;
          font-weight: 900;
          letter-spacing: -1.8px;
        }

        .adnan-logo span {
          color: var(--accent);
        }

        .adnan-nav-links {
          display: flex;
          gap: 38px;
          align-items: center;
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 1.4px;
          text-transform: uppercase;
        }

        .adnan-nav-links a {
          position: relative;
        }

        .adnan-nav-links a::after {
          content: '';
          position: absolute;
          width: 0;
          height: 1px;
          left: 0;
          bottom: -6px;
          background: var(--accent);
          transition: width .3s ease;
        }

        .adnan-nav-links a:hover::after {
          width: 100%;
        }

        .adnan-contact {
          display: flex;
          align-items: center;
          gap: 13px;
          border: 1px solid rgba(23,21,19,.4);
          border-radius: 50px;
          padding: 6px 6px 6px 20px;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 1px;
          transition: .35s;
        }

        .adnan-contact:hover {
          background: var(--ink);
          color: white;
        }

        .adnan-contact-icon {
          width: 34px;
          height: 34px;
          border-radius: 50%;
          background: var(--accent);
          color: white;
          display: grid;
          place-items: center;
        }

        .adnan-hero {
          min-height: 720px;
          position: relative;
          padding-top: 65px;
        }

        .adnan-eyebrow {
          font-family: 'DM Mono', monospace;
          font-size: 11px;
          letter-spacing: 2px;
          color: var(--muted);
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .adnan-live-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: var(--accent);
          box-shadow: 0 0 0 5px rgba(233,77,48,.12);
        }

        .adnan-big-name {
          position: relative;
          z-index: 1;
          margin-top: 55px;
          font-family: 'Inter', sans-serif;
          font-weight: 900;
          letter-spacing: -.095em;
          line-height: .76;
          font-size: clamp(90px, 19vw, 260px);
          pointer-events: none;
        }

        .adnan-big-name .first {
          display: block;
        }

        .adnan-big-name .last {
          display: block;
          text-align: right;
          font-size: .79em;
          letter-spacing: -.085em;
          margin-top: 20px;
        }

        .adnan-portrait-area {
          position: absolute;
          z-index: 2;
          width: min(43%, 480px);
          height: 510px;
          left: 31%;
          top: 100px;
          display: flex;
          justify-content: center;
          align-items: flex-end;
          pointer-events: none;
        }

        .adnan-portrait-bg {
          position: absolute;
          bottom: 0;
          width: 85%;
          height: 77%;
          background: var(--paper);
          border-radius: 180px 180px 0 0;
        }

        .adnan-portrait {
          position: relative;
          z-index: 2;
          width: 100%;
          height: 100%;
          object-fit: contain;
          object-position: bottom center;
          filter: saturate(.82);
          -webkit-mask-image: linear-gradient(to bottom, black 88%, transparent 100%);
          mask-image: linear-gradient(to bottom, black 88%, transparent 100%);
        }

        .adnan-portrait-placeholder {
          position: relative;
          z-index: 2;
          width: 70%;
          height: 88%;
          display: flex;
          justify-content: center;
          align-items: center;
          background: linear-gradient(145deg,#d8cbb9,#a99c8b);
          color: rgba(23,21,19,.45);
          font-family: 'Inter', sans-serif;
          font-weight: 900;
          font-size: 100px;
          border-radius: 180px 180px 0 0;
        }

        .adnan-side-note {
          position: absolute;
          right: 0;
          top: 90px;
          writing-mode: vertical-rl;
          font-family: 'DM Mono', monospace;
          font-size: 10px;
          letter-spacing: 2px;
          color: var(--muted);
        }

        .adnan-intro {
          position: relative;
          z-index: 4;
          width: 270px;
          margin-top: 65px;
        }

        .adnan-roles {
          font-family: 'DM Mono', monospace;
          font-size: 10px;
          line-height: 2;
          letter-spacing: 1.5px;
          color: var(--accent);
        }

        .adnan-intro h2 {
          font-family: 'Inter', sans-serif;
          font-size: 26px;
          line-height: 1.15;
          letter-spacing: -1px;
          margin: 17px 0;
        }

        .adnan-intro p {
          color: var(--muted);
          font-size: 14px;
          line-height: 1.8;
        }

        .adnan-intro-line {
          width: 45px;
          height: 2px;
          background: var(--accent);
          margin: 20px 0;
        }

        .adnan-book {
          position: absolute;
          z-index: 5;
          right: 0;
          top: 75px;
          width: 270px;
        }

        .adnan-book-label {
          display: flex;
          justify-content: space-between;
          font-family: 'DM Mono', monospace;
          font-size: 10px;
          letter-spacing: 1px;
          color: var(--muted);
          margin-bottom: 14px;
        }

        .adnan-book-scene {
          height: 230px;
          display: grid;
          place-items: center;
          perspective: 900px;
          background: var(--paper);
          border-radius: 7px;
          overflow: hidden;
        }

        .adnan-book-object {
          width: 120px;
          height: 175px;
          position: relative;
          transform-style: preserve-3d;
          transform: rotateY(-22deg) rotateX(5deg);
          transition: transform .8s cubic-bezier(.2,.8,.2,1);
        }

        .adnan-book-object.open {
          transform: rotateY(-145deg) rotateX(5deg);
        }

        .adnan-book-cover {
          position: absolute;
          inset: 0;
          background: #25231f;
          color: #f5f2ed;
          padding: 17px 12px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          transform-origin: left;
          transform-style: preserve-3d;
          transition: transform .8s;
          border-left: 5px solid var(--accent);
          box-shadow: 5px 5px 15px rgba(0,0,0,.2);
        }

        .adnan-book-object.open .adnan-book-cover {
          transform: rotateY(-155deg);
        }

        .adnan-book-cover small {
          font-family: 'DM Mono', monospace;
          font-size: 7px;
          letter-spacing: 2px;
        }

        .adnan-book-cover strong {
          font-family: 'Inter', sans-serif;
          font-size: 25px;
          line-height: .9;
          letter-spacing: -1.5px;
        }

        .adnan-book-inside {
          position: absolute;
          inset: 0;
          background: #faf7f1;
          color: #24211e;
          padding: 20px 12px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          gap: 12px;
          font-family: 'DM Mono', monospace;
          font-size: 8px;
          line-height: 1.8;
        }

        .adnan-book-caption {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-top: 13px;
          font-size: 12px;
        }

        .adnan-book-caption button {
          border: 0;
          background: var(--accent);
          color: white;
          width: 34px;
          height: 34px;
          border-radius: 50%;
          cursor: pointer;
          display: grid;
          place-items: center;
        }

        .adnan-scroll {
          position: absolute;
          bottom: 32px;
          left: 0;
          display: flex;
          align-items: center;
          gap: 12px;
          font-family: 'DM Mono', monospace;
          color: var(--muted);
          font-size: 9px;
          letter-spacing: 2px;
        }

        .adnan-scroll-line {
          width: 45px;
          height: 1px;
          background: var(--accent);
        }

        .adnan-socials {
          position: absolute;
          bottom: 32px;
          right: 0;
          display: flex;
          gap: 22px;
        }

        .adnan-socials a {
          color: var(--muted);
          transition: color .3s, transform .3s;
        }

        .adnan-socials a:hover {
          color: var(--accent);
          transform: translateY(-4px);
        }

        .adnan-section {
          padding: 120px 0;
          border-top: 1px solid rgba(23,21,19,.12);
        }

        .adnan-section-heading {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          margin-bottom: 55px;
        }

        .adnan-section-heading h2 {
          font-family: 'Inter', sans-serif;
          font-size: clamp(45px, 8vw, 100px);
          line-height: .9;
          letter-spacing: -.07em;
          margin: 15px 0 0;
        }

        .adnan-section-heading p {
          max-width: 240px;
          color: var(--muted);
          font-size: 13px;
          line-height: 1.7;
        }

        .adnan-project {
          display: grid;
          grid-template-columns: 70px 1fr 1fr 50px;
          align-items: center;
          gap: 25px;
          padding: 35px 0;
          border-top: 1px solid rgba(23,21,19,.2);
          cursor: pointer;
          transition: padding .3s;
        }

        .adnan-project:hover {
          padding-left: 15px;
        }

        .adnan-project-number {
          font-family: 'DM Mono', monospace;
          font-size: 11px;
          color: var(--accent);
        }

        .adnan-project h3 {
          font-family: 'Inter', sans-serif;
          font-size: clamp(25px, 4vw, 48px);
          letter-spacing: -2px;
          margin: 0;
        }

        .adnan-project p {
          color: var(--muted);
          font-size: 13px;
          margin: 0;
        }

        .adnan-project-arrow {
          width: 42px;
          height: 42px;
          border: 1px solid rgba(23,21,19,.25);
          border-radius: 50%;
          display: grid;
          place-items: center;
          transition: .3s;
        }

        .adnan-project:hover .adnan-project-arrow {
          background: var(--accent);
          color: white;
          border-color: var(--accent);
          transform: rotate(45deg);
        }

        .adnan-about-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 100px;
        }

        .adnan-about-title {
          font-family: 'Inter', sans-serif;
          font-size: clamp(35px, 5vw, 65px);
          line-height: 1;
          letter-spacing: -.06em;
        }

        .adnan-about-copy {
          color: var(--muted);
          font-size: 15px;
          line-height: 2;
        }

        .adnan-skill-list {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          margin-top: 25px;
        }

        .adnan-skill {
          border: 1px solid rgba(23,21,19,.22);
          border-radius: 40px;
          padding: 11px 17px;
          font-size: 11px;
          letter-spacing: .5px;
        }

        .adnan-contact-section {
          background: #1b1917;
          color: #f5f2ed;
          padding: 110px 0 45px;
        }

        .adnan-contact-section .adnan-eyebrow {
          color: #aaa39b;
        }

        .adnan-contact-title {
          font-family: 'Inter', sans-serif;
          font-size: clamp(55px, 11vw, 145px);
          line-height: .85;
          letter-spacing: -.09em;
          margin: 35px 0;
        }

        .adnan-contact-title span {
          color: var(--accent);
        }

        .adnan-contact-bottom {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-top: 45px;
          margin-top: 70px;
          border-top: 1px solid rgba(255,255,255,.2);
          color: #aaa39b;
          font-size: 12px;
        }

        .adnan-email-link {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          border-bottom: 1px solid var(--accent);
          padding-bottom: 10px;
          font-size: 15px;
        }

        @media (max-width: 900px) {
          .adnan-wrap {
            width: calc(100% - 48px);
          }

          .adnan-hero {
            min-height: 900px;
          }

          .adnan-big-name {
            font-size: clamp(90px, 20vw, 180px);
            margin-top: 75px;
          }

          .adnan-portrait-area {
            width: 58%;
            left: 21%;
            top: 140px;
            height: 440px;
          }

          .adnan-intro {
            margin-top: 90px;
          }

          .adnan-book {
            top: 540px;
            width: 240px;
          }

          .adnan-book-scene {
            height: 190px;
          }

          .adnan-nav-links {
            display: none;
          }

          .adnan-menu-button {
            display: grid !important;
          }

          .adnan-project {
            grid-template-columns: 40px 1fr 35px;
          }

          .adnan-project p {
            display: none;
          }
        }

        @media (max-width: 600px) {
          .adnan-wrap {
            width: calc(100% - 36px);
          }

          .adnan-nav {
            height: 75px;
          }

          .adnan-logo {
            font-size: 22px;
          }

          .adnan-contact {
            font-size: 9px;
            padding-left: 12px;
            gap: 8px;
          }

          .adnan-contact-icon {
            width: 29px;
            height: 29px;
          }

          .adnan-hero {
            min-height: 940px;
            padding-top: 40px;
          }

          .adnan-big-name {
            font-size: 21vw;
            margin-top: 70px;
          }

          .adnan-big-name .last {
            margin-top: 15px;
          }

          .adnan-portrait-area {
            top: 145px;
            left: 12%;
            width: 76%;
            height: 390px;
          }

          .adnan-intro {
            width: 100%;
            margin-top: 70px;
          }

          .adnan-intro h2 {
            max-width: 280px;
            font-size: 24px;
          }

          .adnan-book {
            top: 660px;
            width: 100%;
          }

          .adnan-book-scene {
            height: 175px;
          }

          .adnan-book-object {
            height: 140px;
            width: 95px;
          }

          .adnan-scroll {
            bottom: 10px;
          }

          .adnan-socials {
            bottom: 10px;
            gap: 15px;
          }

          .adnan-side-note {
            display: none;
          }

          .adnan-section {
            padding: 80px 0;
          }

          .adnan-section-heading {
            display: block;
          }

          .adnan-section-heading p {
            margin-top: 25px;
          }

          .adnan-project {
            grid-template-columns: 32px 1fr 35px;
            gap: 10px;
            padding: 25px 0;
          }

          .adnan-project h3 {
            font-size: 26px;
          }

          .adnan-about-grid {
            grid-template-columns: 1fr;
            gap: 30px;
          }

          .adnan-contact-section {
            padding-top: 80px;
          }

          .adnan-contact-bottom {
            flex-direction: column;
            align-items: flex-start;
            gap: 22px;
          }
        }

        .adnan-menu-button {
          display: none;
          width: 38px;
          height: 38px;
          border: 1px solid rgba(23,21,19,.3);
          border-radius: 50%;
          background: transparent;
          place-items: center;
          cursor: pointer;
        }

        .adnan-mobile-menu {
          position: absolute;
          top: 75px;
          left: 0;
          right: 0;
          z-index: 30;
          background: var(--page);
          padding: 25px;
          display: flex;
          flex-direction: column;
          gap: 22px;
          border-bottom: 1px solid rgba(23,21,19,.2);
        }

        @media (prefers-reduced-motion: reduce) {
          *, *::before, *::after {
            animation-duration: .01ms !important;
            transition-duration: .01ms !important;
          }
        }
      `}</style>

      <div className="adnan-wrap">
        <nav className="adnan-nav">
          <a href="#home" className="adnan-logo">
            AM<span>.</span>
          </a>

          <div className="adnan-nav-links">
            <a href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#work">Selected Work</a>
            <a href="#contact">Contact</a>
          </div>

          <a href="#contact" className="adnan-contact">
            LET'S TALK
            <span className="adnan-contact-icon">
              <ArrowUpRight size={17} />
            </span>
          </a>

          <button
            className="adnan-menu-button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={18} /> : <ArrowRight size={18} />}
          </button>
        </nav>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              className="adnan-mobile-menu"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
            >
              <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
              <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
              <a href="#work" onClick={() => setMenuOpen(false)}>Selected Work</a>
              <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
            </motion.div>
          )}
        </AnimatePresence>

        <section className="adnan-hero" id="home">
          <div className="adnan-eyebrow">
            <span className="adnan-live-dot" />
            AVAILABLE FOR CREATIVE PROJECTS
          </div>

          <motion.div
            className="adnan-big-name"
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="first">{PROFILE.name}</span>
            <span className="last">{PROFILE.surname}</span>
          </motion.div>

          <motion.div
            className="adnan-portrait-area"
            initial={{ opacity: 0, y: 70, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1.3, delay: 0.2 }}
          >
            <div className="adnan-portrait-bg" />
            {portrait ? (
              <img
                src={portrait}
                alt="Adnan Mustafa"
                className="adnan-portrait"
              />
            ) : (
              <div className="adnan-portrait-placeholder">AM</div>
            )}
          </motion.div>

          <div className="adnan-side-note">
            DESIGN · DIGITAL · CREATIVE
          </div>

          <motion.div
            className="adnan-intro"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.7, duration: 0.8 }}
          >
            <div className="adnan-roles">
              {PROFILE.roles.map((role) => (
                <div key={role}>{role}</div>
              ))}
            </div>

            <h2>Building ideas into digital experiences.</h2>
            <div className="adnan-intro-line" />
            <p>{PROFILE.description}</p>
          </motion.div>

          <motion.div
            className="adnan-book"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.9 }}
          >
            <div className="adnan-book-label">
              <span>MY CREATIVE JOURNEY</span>
              <span>01 — 03</span>
            </div>

            <div className="adnan-book-scene">
              <div className={`adnan-book-object ${bookOpen ? "open" : ""}`}>
                <div className="adnan-book-inside">
                  <strong>CREATIVE<br />MINDSET</strong>
                  <span>Ideas become reality through execution.</span>
                </div>
                <div className="adnan-book-cover">
                  <small>PERSONAL PORTFOLIO</small>
                  <strong>ADNAN<br />MUSTAFA</strong>
                  <small>DESIGN · DIGITAL · FREELANCE</small>
                </div>
              </div>
            </div>

            <div className="adnan-book-caption">
              <span>Explore my world</span>
              <button
                onClick={() => setBookOpen(!bookOpen)}
                aria-label="Open or close book"
              >
                <ArrowUpRight size={18} />
              </button>
            </div>
          </motion.div>

          <div className="adnan-scroll">
            <span className="adnan-scroll-line" />
            SCROLL TO EXPLORE
          </div>

          <div className="adnan-socials">
            <a href={PROFILE.instagram} target="_blank" rel="noreferrer" aria-label="Instagram">
              <Instagram size={17} />
            </a>
            <a href={PROFILE.github} target="_blank" rel="noreferrer" aria-label="GitHub">
              <Github size={17} />
            </a>
            <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <Linkedin size={17} />
            </a>
            <a href={`mailto:${PROFILE.email}`} aria-label="Email">
              <Mail size={17} />
            </a>
          </div>
        </section>

        <section className="adnan-section" id="work">
          <div className="adnan-section-heading">
            <div>
              <div className="adnan-eyebrow">01 / SELECTED PROJECTS</div>
              <h2>MY WORK<span style={{ color: "var(--accent)" }}>.</span></h2>
            </div>
            <p>
              A selection of digital projects, creative experiments and
              experiences built with attention to detail.
            </p>
          </div>

          {projects.map((item, index) => (
            <motion.div
              className="adnan-project"
              key={item.number}
              onClick={() => setActiveProject(index)}
              whileHover={{ x: 8 }}
            >
              <span className="adnan-project-number">{item.number}</span>
              <h3>{item.title}</h3>
              <p>{item.category}</p>
              <span className="adnan-project-arrow">
                <ArrowUpRight size={19} />
              </span>
            </motion.div>
          ))}

          <AnimatePresence mode="wait">
            <motion.div
              key={project.number}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              style={{
                marginTop: 35,
                padding: 28,
                background: project.color,
                color: "#171513",
                borderRadius: 5,
              }}
            >
              <div className="adnan-eyebrow" style={{ color: "#332b23" }}>
                PROJECT {project.number} / FEATURED
              </div>
              <h3 style={{
                fontFamily: "Inter",
                fontSize: "clamp(28px, 5vw, 55px)",
                letterSpacing: "-.06em",
                margin: "18px 0 8px",
              }}>
                {project.title}
              </h3>
              <p style={{ fontSize: 14, lineHeight: 1.7, maxWidth: 450 }}>
                {project.description}
              </p>
            </motion.div>
          </AnimatePresence>
        </section>

        <section className="adnan-section" id="about">
          <div className="adnan-eyebrow">02 / A LITTLE ABOUT ME</div>
          <div className="adnan-about-grid" style={{ marginTop: 35 }}>
            <h2 className="adnan-about-title">
              Creativity is not just what I do. It's how I think.
            </h2>

            <div>
              <p className="adnan-about-copy">
                I'm Adnan Mustafa, a freelancer with an interest in graphic
                design, digital experiences and creative problem-solving.
                I enjoy exploring ideas, learning new tools and turning
                concepts into work that feels distinctive.
              </p>

              <div className="adnan-skill-list">
                {[
                  "Graphic Design",
                  "Freelancing",
                  "Creative Direction",
                  "Web Design",
                  "Digital Marketing Interest",
                ].map((skill) => (
                  <span className="adnan-skill" key={skill}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>

      <section className="adnan-contact-section" id="contact">
        <div className="adnan-wrap">
          <div className="adnan-eyebrow">03 / HAVE A PROJECT IN MIND?</div>
          <h2 className="adnan-contact-title">
            LET'S MAKE<br />
            SOMETHING <span>GREAT.</span>
          </h2>

          <a
            href={`mailto:${PROFILE.email}`}
            className="adnan-email-link"
          >
            {PROFILE.email}
            <ArrowUpRight size={19} />
          </a>

          <div className="adnan-contact-bottom">
            <span>© {new Date().getFullYear()} ADNAN MUSTAFA</span>
            <span>{PROFILE.location}</span>
            <span>DESIGNED WITH INTENTION.</span>
          </div>
        </div>
      </section>
    </main>
  );
}
