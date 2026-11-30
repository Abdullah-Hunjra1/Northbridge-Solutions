/* eslint-disable react/no-unescaped-entities */

import Link from "next/link";
import {
  ArrowUpRight,
  Lightbulb,
  Handshake,
  TrendingUp,
} from "lucide-react";
import Reveal from "@/components/Reveal";

const values = [
  {
    icon: Lightbulb,
    title: "Practical Expertise",
    description:
      "We combine business understanding with modern technology to deliver meaningful solutions.",
  },
  {
    icon: Handshake,
    title: "Collaborative Approach",
    description:
      "We work closely with our clients to understand their goals and build solutions around them.",
  },
  {
    icon: TrendingUp,
    title: "Growth Focused",
    description:
      "Our solutions are designed to simplify operations and support long-term business growth.",
  },
];

const About = () => {
  return (
    <section id="about" className="bg-white py-20 sm:py-28 lg:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-[0.95fr_1.05fr] lg:gap-24 lg:px-8">
        {/* Left content */}
        <div className="lg:sticky lg:top-32 lg:self-start">
          <Reveal>
            <div className="mb-6 flex items-center gap-3">
              <span className="h-px w-8 shrink-0 bg-gold sm:w-10" />
              <span className="text-[11px] font-semibold tracking-[0.18em] text-gold-deep sm:text-xs sm:tracking-[0.2em]">
                ABOUT NORTHBRIDGE
              </span>
            </div>
          </Reveal>

          <Reveal delay={80}>
            <h2 className="max-w-xl text-[2rem] leading-[1.15] font-medium tracking-tight text-navy sm:text-4xl lg:text-5xl">
              Your Partner in Building{" "}
              <span className="text-blue italic">What's Next.</span>
            </h2>
          </Reveal>

          <Reveal delay={160}>
            <p className="mt-7 text-base leading-8 text-ink-muted sm:text-[17px]">
              At Northbridge Solutions, we believe every business deserves
              access to the right expertise and technology to move forward.
            </p>
            <p className="mt-5 text-base leading-8 text-ink-muted sm:text-[17px]">
              We partner with startups and established organizations to
              simplify complex challenges, improve business operations, and
              create practical digital solutions that make a difference.
            </p>
          </Reveal>

          <Reveal delay={240}>
            <Link
              href="#services"
              className="group mt-9 inline-flex items-center gap-2 border-b-2 border-gold pb-2 text-sm font-semibold text-navy transition-colors duration-200 hover:text-gold-deep"
            >
              Discover Our Services
              <ArrowUpRight
                size={17}
                className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
          </Reveal>
        </div>

        {/* Right content */}
        <div className="border-t border-navy/15">
          {values.map((value, index) => {
            const Icon = value.icon;

            return (
              <Reveal key={value.title} delay={index * 100}>
                <div className="group flex gap-5 border-b border-navy/15 py-8 transition-colors duration-300 hover:bg-light/60 sm:gap-7 sm:px-4 sm:py-10">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-light text-blue transition-colors duration-300 group-hover:bg-navy group-hover:text-white sm:h-14 sm:w-14">
                    <Icon size={24} strokeWidth={1.6} />
                  </div>

                  <div className="min-w-0">
                    <span className="text-xs font-semibold tracking-widest text-gold-deep">
                      0{index + 1}
                    </span>

                    <h3 className="mt-2 text-xl font-medium text-navy sm:text-2xl">
                      {value.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-ink-muted sm:text-[15px]">
                      {value.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default About;