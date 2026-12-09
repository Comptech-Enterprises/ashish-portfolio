"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { NAV } from "@/lib/content";

/** `base` prefixes in-page anchors so they resolve to the homepage when the navbar is used on other routes. */
export default function Navbar({ base = "" }: { base?: string }) {
  const [open, setOpen] = useState(false);
  const href = (h: string) => (h.startsWith("#") ? `${base}${h}` : h);

  useEffect(() => {
    document.body.classList.toggle("menu-open", open);
    const handleResize = () => {
      if (window.innerWidth > 860) setOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [open]);

  return (
    <>
      <header className="nav" id="nav">
        <a href={href("#top")} className="nav__logo" aria-label="Proud BNI Member">
          <Image
            src="/assets/bni.png"
            alt="Proud BNI Member"
            width={183}
            height={96}
            priority
            className="nav__logo-img"
          />
        </a>
        <nav className="nav__links">
          {NAV.map((n) => (
            <a key={n.href} href={href(n.href)}>
              {n.label}
            </a>
          ))}
        </nav>
        <div className="nav__cta">
          <a href={href("#contact")} className="btn btn--sm" data-magnet>
            <span>Let’s talk</span>
          </a>
          <a href="/" className="btn btn--sm btn--outline" data-magnet>
            <span>Join Us</span>
          </a>
        </div>
        <button
          className="nav__burger"
          aria-label="Menu"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <i />
          <i />
        </button>
      </header>
      <div className="menu" aria-hidden={!open}>
        {[...NAV, { href: "#contact", label: "Contact" }].map((n) => (
          <a key={n.href} href={href(n.href)} onClick={() => setOpen(false)}>
            {n.label}
          </a>
        ))}
      </div>
    </>
  );
}
