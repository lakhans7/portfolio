"use client";

import { useEffect, useState } from "react";
import styles from "./home.module.css";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <header className={`${styles.nav} ${scrolled ? styles.navScrolled : ""}`}>
      <div className={styles.navInner}>
        <a href="#home" className={`${styles.brand} glow-text`}>
          LAKHAN<span className={styles.accent}>.DEV</span>
        </a>
        <nav className={styles.navLinks}>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact" className={styles.navCta}>
            Contact
          </a>
        </nav>
      </div>
    </header>
  );
}

export function RotatingRole({ roles }: { roles: string[] }) {
  const [i, setI] = useState(0);
  const [text, setText] = useState(roles[0]);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const t = setInterval(() => setI((v) => (v + 1) % roles.length), 2600);
      return () => clearInterval(t);
    }
    const full = roles[i];
    let delay = deleting ? 40 : 80;
    if (!deleting && text === full) delay = 1800;
    const t = setTimeout(() => {
      if (!deleting && text === full) setDeleting(true);
      else if (deleting && text === "") {
        setDeleting(false);
        setI((v) => (v + 1) % roles.length);
      } else setText(deleting ? full.slice(0, text.length - 1) : full.slice(0, text.length + 1));
    }, delay);
    return () => clearTimeout(t);
  }, [text, deleting, i, roles]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setText(roles[i]);
  }, [i, roles]);

  return (
    <span className={styles.role}>
      <span className="glow-text">{text}</span>
      <span className={styles.caret} aria-hidden />
      <span className={styles.srOnly}>{roles.join(", ")}</span>
    </span>
  );
}
