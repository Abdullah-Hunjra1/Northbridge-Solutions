/* eslint-disable react/no-unescaped-entities */

import Link from "next/link";
import {
  ArrowUpRight,
  Lightbulb,
  Handshake,
  TrendingUp,
} from "lucide-react";

const About = () => {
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

  return (
    <section id="about" className="bg-white py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl gap-16 px-6 lg:grid-cols-2 lg:gap-24 lg:px-8">

        {/* Left Content */}
        <div>
          <div className="mb-6 flex items-center gap-3">
            <span className="h-px w-10 bg-[#C18B48]" />
            <span className="text-xs font-semibold tracking-[0.2em] text-[#C18B48]">
              ABOUT NORTHBRIDGE
            </span>
          </div>

          <h2 className="max-w-xl text-3xl leading-tight font-semibold tracking-tight text-[#101D36] sm:text-4xl lg:text-5xl">
            Your Partner in Building What's Next.
          </h2>

          <p className="mt-7 text-base leading-8 text-gray-600">
            At Northbridge Solutions, we believe every business deserves
            access to the right expertise and technology to move forward.
          </p>

          <p className="mt-5 text-base leading-8 text-gray-600">
            We partner with startups and established organizations to
            simplify complex challenges, improve business operations,
            and create practical digital solutions that make a difference.
          </p>

          <Link
            href="#services"
            className="mt-9 inline-flex items-center gap-2 border-b-2 border-[#C18B48] pb-2 text-sm font-semibold text-[#101D36] transition hover:text-[#C18B48]"
          >
            Discover Our Services
            <ArrowUpRight size={17} />
          </Link>
        </div>

        {/* Right Content */}
        <div className="flex flex-col justify-center gap-8">
          {values.map((value, index) => {
            const Icon = value.icon;

            return (
              <div
                key={value.title}
                className="flex gap-6 border-b border-gray-100 pb-8 last:border-0"
              >
                <div className="flex h-14 w-14 shrink-0 items-center justify-center bg-[#EAF0F6] text-[#244A70]">
                  <Icon size={25} strokeWidth={1.6} />
                </div>

                <div>
                  <span className="text-xs font-semibold tracking-widest text-[#C18B48]">
                    0{index + 1}
                  </span>

                  <h3 className="mt-2 text-lg font-semibold text-[#101D36]">
                    {value.title}
                  </h3>

                  <p className="mt-2 text-sm leading-7 text-gray-500">
                    {value.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default About;
