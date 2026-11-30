/* eslint-disable react/no-unescaped-entities */

import Link from "next/link";
import { ArrowUpRight, Globe } from "lucide-react";
import { FaLinkedinIn, FaFacebookF, FaInstagram } from "react-icons/fa";

const Footer = () => {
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

    return (
        <footer className="bg-[#101D36] text-white">
            <div className="mx-auto max-w-7xl px-6 pt-16 pb-8 lg:px-8">

                <div className="grid gap-12 border-b border-white/10 pb-14 sm:grid-cols-2 lg:grid-cols-4">

                    {/* Brand */}
                    <div className="lg:col-span-1">
                        <Link href="#home" className="inline-flex flex-col">
                            <span className="text-xl font-bold tracking-[0.12em]">
                                NORTHBRIDGE
                            </span>
                            <span className="text-[9px] font-medium tracking-[0.2em] text-gray-400">
                                BUSINESS & TECHNOLOGY
                            </span>
                        </Link>

                        <p className="mt-6 max-w-xs text-sm leading-7 text-gray-400">
                            Helping businesses simplify operations, embrace technology,
                            and move forward with confidence.
                        </p>

                        <div className="mt-7 flex gap-3">
                            {[FaLinkedinIn, FaFacebookF, FaInstagram].map((Icon, index) => (
                                <a
                                    key={index}
                                    href="#"
                                    aria-label={["LinkedIn", "Facebook", "Instagram"][index]}
                                    className="flex h-10 w-10 items-center justify-center border border-white/15 text-gray-300 transition hover:border-[#C18B48] hover:text-[#C18B48]"
                                >
                                    <Icon size={17} />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-sm font-semibold tracking-wider text-white">
                            QUICK LINKS
                        </h3>

                        <ul className="mt-6 space-y-4">
                            {quickLinks.map((link) => (
                                <li key={link.name}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-gray-400 transition hover:text-[#C18B48]"
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Services */}
                    <div>
                        <h3 className="text-sm font-semibold tracking-wider text-white">
                            OUR SERVICES
                        </h3>

                        <ul className="mt-6 space-y-4">
                            {services.map((service) => (
                                <li key={service}>
                                    <Link
                                        href="#services"
                                        className="text-sm text-gray-400 transition hover:text-[#C18B48]"
                                    >
                                        {service}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="text-sm font-semibold tracking-wider text-white">
                            GET IN TOUCH
                        </h3>

                        <p className="mt-6 text-sm leading-7 text-gray-400">
                            Have a project in mind? Let's explore how we can work together.
                        </p>

                        <Link
                            href="#contact"
                            className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#C18B48] transition hover:text-white"
                        >
                            Start a Conversation
                            <ArrowUpRight size={16} />
                        </Link>
                    </div>

                </div>

                {/* Bottom Footer */}
                <div className="flex flex-col items-center justify-between gap-4 pt-7 text-center sm:flex-row sm:text-left">
                    <p className="text-xs text-gray-500">
                        © {new Date().getFullYear()} Northbridge Solutions. All rights reserved.
                    </p>

                    <div className="flex items-center gap-2 text-xs text-gray-500">
                        <Globe size={14} />
                        Business & Technology Solutions Worldwide
                    </div>
                </div>

            </div>
        </footer>
    );
};

export default Footer;
