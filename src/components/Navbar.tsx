"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";

const navLinks = [
  { name: "Home", href: "#home", id: "home" },
  { name: "About", href: "#about", id: "about" },
  { name: "Services", href: "#services", id: "services" },
  { name: "Contact", href: "#contact", id: "contact" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");

  // Scrolled state
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menu on Escape or when resizing up to desktop
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const mq = window.matchMedia("(min-width: 768px)");
    const onChange = () => mq.matches && setOpen(false);

    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onChange);
    return () => {
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onChange);
    };
  }, []);

  // Highlight the section currently in view
  useEffect(() => {
    const sections = navLinks
      .map((l) => document.getElementById(l.id))
      .filter((el): el is HTMLElement => el !== null);

    if (!sections.length || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={`fixed top-0 z-50 w-full border-b backdrop-blur-md transition-colors duration-300 ${
        scrolled || open
          ? "border-white/10 bg-navy/95"
          : "border-transparent bg-navy"
      }`}
    >
      <nav
        aria-label="Main navigation"
        className={`mx-auto flex max-w-7xl items-center justify-between px-6 transition-[height] duration-300 lg:px-8 ${
          scrolled ? "h-16" : "h-16 md:h-20"
        }`}
      >
        {/* Logo */}
        <Link
          href="#home"
          onClick={() => setOpen(false)}
          className="flex flex-col leading-none"
        >
          <span className="text-lg font-bold tracking-[0.14em] text-white sm:text-xl">
            NORTHBRIDGE
          </span>
          <span className="mt-1.5 text-[9px] font-medium tracking-[0.22em] text-white/60">
            BUSINESS & TECHNOLOGY
          </span>
        </Link>

        {/* Desktop links */}
        <div className="hidden items-center gap-10 md:flex">
          {navLinks.map((link) => {
            const isActive = active === link.id;
            return (
              <Link
                key={link.name}
                href={link.href}
                aria-current={isActive ? "true" : undefined}
                className={`relative py-2 text-sm font-medium transition-colors duration-200 after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:bg-gold after:transition-transform after:duration-300 hover:text-white ${
                  isActive
                    ? "text-white after:scale-x-100"
                    : "text-white/70 after:scale-x-0 hover:after:scale-x-100"
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </div>

        {/* Desktop CTA */}
        <Link
          href="#contact"
          className="hidden items-center gap-2 bg-gold px-5 py-3 text-sm font-semibold text-navy transition duration-200 hover:bg-white active:scale-[0.98] md:inline-flex"
        >
          Get a Quote
          <ArrowUpRight size={16} />
        </Link>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          className="relative -mr-2 flex h-11 w-11 items-center justify-center text-white md:hidden"
        >
          <span className="relative block h-3.5 w-6">
            <span
              className={`absolute left-0 block h-px w-6 bg-current transition-all duration-300 ${
                open ? "top-1/2 rotate-45" : "top-0"
              }`}
            />
            <span
              className={`absolute top-1/2 left-0 block h-px w-6 bg-current transition-opacity duration-200 ${
                open ? "opacity-0" : "opacity-100"
              }`}
            />
            <span
              className={`absolute left-0 block h-px w-6 bg-current transition-all duration-300 ${
                open ? "top-1/2 -rotate-45" : "top-full"
              }`}
            />
          </span>
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        inert={!open}
        className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out md:hidden ${
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <div className="mx-6 border-t border-white/10 pt-2 pb-8">
            <ul>
              {navLinks.map((link, i) => (
                <li key={link.name} className="border-b border-white/10">
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between py-4 text-base font-medium text-white"
                  >
                    <span className="flex items-baseline gap-4">
                      <span className="text-xs tracking-widest text-gold">
                        0{i + 1}
                      </span>
                      {link.name}
                    </span>
                    <ArrowUpRight size={18} className="text-white/40" />
                  </Link>
                </li>
              ))}
            </ul>

            <Link
              href="#contact"
              onClick={() => setOpen(false)}
              className="mt-7 flex w-full items-center justify-center gap-2 bg-gold px-6 py-4 text-sm font-semibold text-navy transition active:scale-[0.98]"
            >
              Get a Quote
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;