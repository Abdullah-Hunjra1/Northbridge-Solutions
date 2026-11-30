/* eslint-disable react/no-unescaped-entities */

import Link from "next/link";
import { ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative flex min-h-[720px] items-center overflow-hidden bg-[#101D36] pt-28"
    >
      {/* Background decoration */}
      <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full border border-white/10" />
      <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full border border-white/10" />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-16 px-6 py-20 lg:grid-cols-2 lg:px-8">

        {/* Left Content */}
        <div>
          <div className="mb-7 flex items-center gap-3">
            <span className="h-px w-10 bg-[#C18B48]" />
            <span className="text-xs font-semibold tracking-[0.2em] text-[#C18B48]">
              BUSINESS & TECHNOLOGY CONSULTING
            </span>
          </div>

          <h1 className="max-w-2xl text-4xl leading-[1.15] font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Building Better Businesses Through{" "}
            <span className="text-[#C18B48]">
              Smarter Solutions.
            </span>
          </h1>

          <p className="mt-7 max-w-xl text-base leading-8 text-gray-300">
            We help businesses simplify operations, embrace technology,
            and unlock new opportunities through reliable digital
            solutions and strategic expertise.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link
              href="#services"
              className="inline-flex items-center gap-3 bg-[#C18B48] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#a97538]"
            >
              Explore Our Services
              <ArrowRight size={17} />
            </Link>

            <Link
              href="#contact"
              className="inline-flex items-center gap-2 border border-white/30 px-7 py-4 text-sm font-semibold text-white transition hover:bg-white hover:text-[#101D36]"
            >
              Let's Talk
              <ArrowUpRight size={17} />
            </Link>
          </div>

          <div className="mt-12 flex flex-wrap gap-x-7 gap-y-3">
            {["Client-Focused", "Reliable Solutions", "Global Perspective"].map(
              (item) => (
                <div key={item} className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-[#C18B48]" />
                  <span className="text-xs text-gray-300">{item}</span>
                </div>
              )
            )}
          </div>
        </div>

        {/* Right Visual */}
        <div className="relative hidden lg:block">
          <div className="relative ml-auto max-w-[510px]">
            <div className="absolute -inset-5 border border-[#C18B48]/30" />

            <div className="relative flex aspect-[5/4] items-center justify-center overflow-hidden bg-gradient-to-br from-[#244A70] to-[#172A46]">
              <div className="absolute h-72 w-72 rounded-full border border-white/10" />
              <div className="absolute h-52 w-52 rounded-full border border-white/10" />
              <div className="absolute h-32 w-32 rounded-full border border-[#C18B48]/40" />

              <div className="relative text-center">
                <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center border border-[#C18B48]/50">
                  <ArrowUpRight size={42} className="text-[#C18B48]" />
                </div>

                <p className="text-xs tracking-[0.3em] text-[#C18B48]">
                  THINK FORWARD
                </p>

                <h2 className="mt-3 text-3xl font-semibold text-white">
                  Move Beyond
                  <br />
                  Possibilities.
                </h2>
              </div>
            </div>

            <div className="absolute -bottom-7 -left-7 bg-white px-7 py-5 shadow-xl">
              <p className="text-xs font-medium tracking-wider text-gray-500">
                OUR APPROACH
              </p>
              <p className="mt-1 text-lg font-bold text-[#101D36]">
                Strategy. Innovation. Growth.
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;
