"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const links = [
  { href: "/", label: "Home" },
  { href: "/#service-lines", label: "Capabilities" },
  { href: "/#service-types", label: "Services" },
  { href: "/#sectors", label: "Sectors" },
  { href: "/insights", label: "Insights" },
  { href: "/#contact", label: "Contact" }
];

export function Header() {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        button.current?.focus();
      }
    };
    const desktop = window.matchMedia("(min-width: 861px)");
    const closeOnResize = () => { if (desktop.matches) setOpen(false); };
    document.addEventListener("keydown", closeOnEscape);
    desktop.addEventListener("change", closeOnResize);
    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      desktop.removeEventListener("change", closeOnResize);
    };
  }, [open]);
  return (
    <><header className="site-header">
      <nav className="nav container" aria-label="Main navigation">
        <button ref={button} type="button" className={'original-menu-button' + (open ? ' is-open' : '')} aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} aria-controls="original-mobile-menu" onClick={() => setOpen(!open)}><span /><span /><span /></button>
        <Link className="brand header-wordmark" href="/" aria-label="Lumaveris Home">
          <span aria-hidden="true"><span className="header-wordmark-accent">Luma</span>veris</span>
        </Link>
        <div className="nav-links">{links.map(link => <Link key={link.href} href={link.href}>{link.label}</Link>)}</div>
      </nav>
    </header>
    <nav id="original-mobile-menu" className={'original-mobile-menu' + (open ? ' is-open' : '')} aria-label="Mobile navigation" inert={!open}><ul>{links.map(link => <li key={link.href}><Link href={link.href} onClick={() => { setOpen(false); button.current?.focus(); }}>{link.label}</Link></li>)}</ul></nav></>
  );
}
