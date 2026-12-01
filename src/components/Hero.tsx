/* eslint-disable react/no-unescaped-entities */

import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

const approachItems = [
    { number: "01", name: "Web Development" },
    { number: "02", name: "IT Consulting" },
    { number: "03", name: "Business Automation" },
    { number: "04", name: "Custom Software Solutions" },
    { number: "05", name: "E-commerce Solutions" },
];


const Hero = () => {
    return (
        <section
            id="home"
            className="relative overflow-hidden bg-navy pt-16 md:pt-20 lg:flex lg:min-h-[100svh] lg:items-center"
        >
            {/* Background decoration */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-32 -right-32 h-96 w-96 rounded-full border border-white/[0.07]"
            />
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-20 -right-20 h-72 w-72 rounded-full border border-white/[0.07]"
            />

            <div className="relative mx-auto grid w-full max-w-7xl items-center gap-14 px-6 py-16 sm:py-20 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20 lg:px-8 lg:py-24">
                {/* Left content */}
                <div>
                    <div
                        className="fade-up mb-6 flex items-center gap-3 sm:mb-7"
                        style={{ "--delay": "0ms" } as React.CSSProperties}
                    >
                        <span className="h-px w-8 shrink-0 bg-gold sm:w-10" />
                        <span className="text-[11px] font-semibold tracking-[0.18em] text-gold sm:text-xs sm:tracking-[0.2em]">
                            BUSINESS & TECHNOLOGY CONSULTING
                        </span>
                    </div>

                    <h1
                        className="fade-up max-w-2xl text-[2.25rem] leading-[1.1] font-medium tracking-tight text-white sm:text-5xl lg:text-6xl xl:text-[4.25rem]"
                        style={{ "--delay": "100ms" } as React.CSSProperties}
                    >
                        Building Better Businesses Through{" "}
                        <span className="text-gold italic">Smarter Solutions.</span>
                    </h1>

                    <p
                        className="fade-up mt-6 max-w-xl text-base leading-7 text-white/75 sm:mt-7 sm:leading-8"
                        style={{ "--delay": "200ms" } as React.CSSProperties}
                    >
                        We help businesses simplify operations, embrace technology, and
                        unlock new opportunities through reliable digital solutions and
                        strategic expertise.
                    </p>

                    <div
                        className="fade-up mt-9 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:items-center sm:gap-4"
                        style={{ "--delay": "300ms" } as React.CSSProperties}
                    >
                        <Link
                            href="#services"
                            className="group inline-flex w-full items-center justify-center gap-3 bg-gold px-7 py-4 text-sm font-semibold text-navy transition duration-200 hover:bg-white active:scale-[0.98] sm:w-auto"
                        >
                            Explore Our Services
                            <ArrowRight
                                size={17}
                                className="transition-transform duration-200 group-hover:translate-x-1"
                            />
                        </Link>

                        <Link
                            href="#contact"
                            className="group inline-flex w-full items-center justify-center gap-2 border border-white/30 px-7 py-4 text-sm font-semibold text-white transition duration-200 hover:border-white hover:bg-white hover:text-navy active:scale-[0.98] sm:w-auto"
                        >
                            Let's Talk
                            <ArrowUpRight
                                size={17}
                                className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            />
                        </Link>
                    </div>

                </div>

                {/* Right panel  */}
                <div
                    className="fade-up relative lg:ml-auto lg:w-full lg:max-w-md"
                    style={{ "--delay": "300ms" } as React.CSSProperties}
                >
                    <div
                        aria-hidden="true"
                        className="absolute -inset-3 hidden border border-gold/30 lg:block"
                    />

                    <div className="relative border border-white/15 bg-navy-deep/60">
                        <div className="border-b border-white/10 px-6 py-6 sm:px-8 sm:py-7">
                            <p className="text-[11px] font-semibold tracking-[0.2em] text-gold">
                                OUR APPROACH
                            </p>
                            <p className="mt-3 font-serif text-2xl leading-tight font-medium text-white sm:text-[1.75rem]">
                                Strategy. Innovation. Growth.
                            </p>
                        </div>

                        <ul>
                            {approachItems.map((item) => (
                                <li key={item.number} className="border-b border-white/10 last:border-0">
                                    <Link
                                        href="#services"
                                        className="group flex items-center justify-between gap-4 px-6 py-4 transition-colors duration-200 hover:bg-white/[0.04] sm:px-8"
                                    >
                                        <span className="flex items-baseline gap-4">
                                            <span className="text-xs tracking-widest text-gold">
                                                {item.number}
                                            </span>
                                            <span className="text-sm font-medium text-white/90 transition-colors group-hover:text-white">
                                                {item.name}
                                            </span>
                                        </span>
                                        <ArrowUpRight
                                            size={16}
                                            className="shrink-0 text-white/30 transition duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-gold"
                                        />
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;