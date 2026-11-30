/* eslint-disable react/no-unescaped-entities */

import Link from "next/link";
import { ArrowUp, ArrowUpRight, Globe } from "lucide-react";
import { FaLinkedinIn, FaFacebookF, FaInstagram } from "react-icons/fa";
import Reveal from "@/components/Reveal";

const services = [
  "Web Development",
  "IT Consulting",
  "Business Automation",
  "Custom Software",
  "E-commerce Solutions",
];

const quickLinks = [
  { name: "Home", href: "#home" },
  { name: "About Us", href: "#about" },
  { name: "Our Services", href: "#services" },
  { name: "Contact", href: "#contact" },
];

// Existing social links kept as-is (href="#"). Replace with real URLs when available.
const socials = [
  { name: "LinkedIn", href: "#", icon: FaLinkedinIn },
  { name: "Facebook", href: "#", icon: FaFacebookF },
  { name: "Instagram", href: "#", icon: FaInstagram },
];

const linkClass =
  "inline-block py-1.5 text-sm text-white/60 transition-colors duration-200 hover:text-gold";

const Footer = () => {
  return (
    <footer className="bg-navy-deep text-white">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* CTA band */}
        <Reveal>
          <div className="flex flex-col gap-8 border-b border-white/10 py-16 sm:py-20 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="mb-5 text-[11px] font-semibold tracking-[0.2em] text-gold">
                GET IN TOUCH
              </p>
              <p className="font-serif text-[1.75rem] leading-[1.2] font-medium sm:text-4xl">
                Have a project in mind?{" "}
                <span className="text-white/60 italic">
                  Let's explore how we can work together.
                </span>
              </p>
            </div>

            <Link
              href="#contact"
              className="group inline-flex w-full items-center justify-center gap-3 bg-gold px-7 py-4 text-sm font-semibold text-navy transition duration-200 hover:bg-white active:scale-[0.98] sm:w-auto lg:shrink-0"
            >
              Start a Conversation
              <ArrowUpRight
                size={17}
                className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
          </div>
        </Reveal>

        {/* Link columns */}
        <div className="grid gap-12 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_1fr_0.8fr] lg:gap-16 lg:py-16">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link href="#home" className="inline-flex flex-col leading-none">
              <span className="text-xl font-bold tracking-[0.14em]">
                NORTHBRIDGE
              </span>
              <span className="mt-1.5 text-[9px] font-medium tracking-[0.22em] text-white/50">
                BUSINESS & TECHNOLOGY
              </span>
            </Link>

            <p className="mt-6 max-w-xs text-sm leading-7 text-white/60">
              Helping businesses simplify operations, embrace technology, and
              move forward with confidence.
            </p>
          </div>

          {/* Quick links */}
          <nav aria-label="Quick links">
            <h3 className="font-sans text-[11px] font-semibold tracking-[0.2em] text-gold">
              QUICK LINKS
            </h3>
            <ul className="mt-5">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className={linkClass}>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Services */}
          <nav aria-label="Services">
            <h3 className="font-sans text-[11px] font-semibold tracking-[0.2em] text-gold">
              OUR SERVICES
            </h3>
            <ul className="mt-5">
              {services.map((service) => (
                <li key={service}>
                  <Link href="#services" className={linkClass}>
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Social */}
          <div>
            <h3 className="font-sans text-[11px] font-semibold tracking-[0.2em] text-gold">
              FOLLOW US
            </h3>
            <div className="mt-5 flex gap-3">
              {socials.map(({ name, href, icon: Icon }) => (
                <a
                  key={name}
                  href={href}
                  aria-label={name}
                  className="flex h-11 w-11 items-center justify-center border border-white/15 text-white/70 transition duration-200 hover:border-gold hover:bg-gold hover:text-navy"
                >
                  <Icon size={17} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col gap-4 border-t border-white/10 py-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-white/50">
            ©2026 Northbridge Solutions. All rights
            reserved.
          </p>

          <div className="flex items-center justify-between gap-6 sm:justify-end">
            <div className="flex items-center gap-2 text-xs text-white/50">
              <Globe size={14} aria-hidden="true" />
              Business & Technology Solutions Worldwide
            </div>

            <Link
              href="#home"
              aria-label="Back to top"
              className="group flex h-10 w-10 shrink-0 items-center justify-center border border-white/15 text-white/70 transition duration-200 hover:border-gold hover:text-gold"
            >
              <ArrowUp
                size={16}
                className="transition-transform duration-200 group-hover:-translate-y-0.5"
              />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;