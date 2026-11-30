"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowUpRight,
  Code2,
  MonitorCog,
  Workflow,
  Blocks,
  ShoppingCart,
} from "lucide-react";
import Reveal from "@/components/Reveal";

const services = [
  {
    number: "01",
    icon: Code2,
    title: "Web Development",
    description:
      "Modern, responsive websites and web applications designed to strengthen your digital presence.",
  },
  {
    number: "02",
    icon: MonitorCog,
    title: "IT Consulting",
    description:
      "Practical technology guidance to help businesses make smarter decisions and improve operations.",
  },
  {
    number: "03",
    icon: Workflow,
    title: "Business Automation",
    description:
      "Streamline repetitive tasks and workflows to save time, reduce manual effort, and improve efficiency.",
  },
  {
    number: "04",
    icon: Blocks,
    title: "Custom Software Solutions",
    description:
      "Purpose-built software tailored to your business requirements, processes, and long-term goals.",
  },
  {
    number: "05",
    icon: ShoppingCart,
    title: "E-commerce Solutions",
    description:
      "Scalable online stores that help businesses manage products, reach customers, and grow sales.",
  },
];

const Services = () => {
  const [active, setActive] = useState(0);
  const current = services[active];
  const CurrentIcon = current.icon;

  return (
    <section id="services" className="bg-light py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Heading */}
        <div className="grid items-end gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <Reveal>
            <div className="mb-6 flex items-center gap-3">
              <span className="h-px w-8 shrink-0 bg-gold sm:w-10" />
              <span className="text-[11px] font-semibold tracking-[0.18em] text-gold-deep sm:text-xs sm:tracking-[0.2em]">
                WHAT WE OFFER
              </span>
            </div>
            <h2 className="text-[2rem] leading-[1.15] font-medium tracking-tight text-navy sm:text-4xl lg:text-5xl">
              Solutions Designed Around{" "}
              <span className="text-blue italic">Your Business.</span>
            </h2>
          </Reveal>

          <Reveal delay={100}>
            <p className="text-base leading-8 text-ink-muted sm:text-[17px]">
              From digital foundations to smarter business operations, we
              provide the expertise and technology to help you move forward.
            </p>
          </Reveal>
        </div>

        {/* Index + detail panel */}
        <div className="mt-14 grid gap-10 sm:mt-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
          {/* Service index */}
          <ul className="border-t border-navy/20">
            {services.map((service, index) => {
              const isActive = active === index;
              const Icon = service.icon;

              return (
                <li key={service.number} className="border-b border-navy/20">
                  <Reveal delay={index * 80}>
                    <button
                      type="button"
                      onClick={() => setActive(index)}
                      onMouseEnter={() => setActive(index)}
                      onFocus={() => setActive(index)}
                      aria-expanded={isActive}
                      className="group relative flex w-full items-center gap-5 py-6 text-left sm:gap-8 sm:py-7 lg:py-8"
                    >
                      {/* Active indicator */}
                      <span
                        aria-hidden="true"
                        className={`absolute top-0 left-0 h-px w-full origin-left bg-gold transition-transform duration-500 ${
                          isActive ? "scale-x-100" : "scale-x-0"
                        }`}
                      />

                      <span
                        className={`w-9 shrink-0 font-serif text-xl transition-colors duration-300 sm:w-12 sm:text-2xl ${
                          isActive ? "text-gold-deep" : "text-navy/35"
                        }`}
                      >
                        {service.number}
                      </span>

                      <span
                        className={`flex-1 font-serif text-[1.35rem] leading-tight font-medium transition-all duration-300 sm:text-2xl lg:text-[1.7rem] ${
                          isActive
                            ? "translate-x-1 text-navy"
                            : "text-navy/70 group-hover:text-navy"
                        }`}
                      >
                        {service.title}
                      </span>

                      <ArrowUpRight
                        size={22}
                        strokeWidth={1.5}
                        className={`shrink-0 transition-all duration-300 ${
                          isActive
                            ? "rotate-0 text-gold-deep"
                            : "rotate-45 text-navy/30"
                        }`}
                      />
                    </button>

                    {/* Mobile / tablet: inline expanded detail */}
                    <div
                      inert={!isActive}
                      className={`grid transition-[grid-template-rows,opacity] duration-400 ease-out lg:hidden ${
                        isActive
                          ? "grid-rows-[1fr] opacity-100"
                          : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="flex gap-5 pb-7 sm:gap-8">
                          <div className="flex h-12 w-9 shrink-0 items-start sm:w-12">
                            <Icon
                              size={26}
                              strokeWidth={1.4}
                              className="text-blue"
                            />
                          </div>
                          <div>
                            <p className="text-sm leading-7 text-ink-muted sm:text-[15px]">
                              {service.description}
                            </p>
                            <Link
                              href="#contact"
                              className="group/link mt-5 inline-flex items-center gap-2 border-b-2 border-gold pb-1.5 text-sm font-semibold text-navy"
                            >
                              Discuss Your Project
                              <ArrowUpRight
                                size={16}
                                className="transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                              />
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Reveal>
                </li>
              );
            })}
          </ul>

          {/* Desktop detail panel */}
          <div className="hidden lg:block">
            <div className="sticky top-28">
              <div className="relative flex min-h-[440px] flex-col justify-between overflow-hidden bg-navy p-10 xl:p-12">
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-1 bg-gold"
                />

                {/* Ghost number */}
                <span
                  key={`n-${active}`}
                  aria-hidden="true"
                  className="fade-up pointer-events-none absolute -right-2 -bottom-10 font-serif text-[13rem] leading-none font-medium text-white/[0.04] select-none"
                >
                  {current.number}
                </span>

                <div key={active} className="fade-up relative">
                  <div className="flex h-16 w-16 items-center justify-center border border-gold/50 text-gold">
                    <CurrentIcon size={30} strokeWidth={1.4} />
                  </div>

                  <p className="mt-10 text-[11px] font-semibold tracking-[0.2em] text-gold">
                    SERVICE {current.number} / 0{services.length}
                  </p>

                  <h3 className="mt-4 font-serif text-3xl leading-tight font-medium text-white xl:text-4xl">
                    {current.title}
                  </h3>

                  <p className="mt-5 max-w-sm text-[15px] leading-8 text-white/70">
                    {current.description}
                  </p>
                </div>

                <Link
                  href="#contact"
                  className="group relative mt-10 inline-flex w-fit items-center gap-3 bg-gold px-6 py-4 text-sm font-semibold text-navy transition duration-200 hover:bg-white active:scale-[0.98]"
                >
                  Discuss Your Project
                  <ArrowUpRight
                    size={16}
                    className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;