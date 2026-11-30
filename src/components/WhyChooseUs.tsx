import { ShieldCheck, Target, Users, TrendingUp } from "lucide-react";
import Reveal from "@/components/Reveal";

const reasons = [
  {
    icon: ShieldCheck,
    title: "Reliable Partnership",
    description:
      "We prioritize transparency, clear communication, and dependable service throughout every engagement.",
  },
  {
    icon: Target,
    title: "Tailored Solutions",
    description:
      "Every business is different. We focus on solutions that align with your specific needs and objectives.",
  },
  {
    icon: Users,
    title: "Client-First Approach",
    description:
      "Your goals guide our process. We collaborate closely to understand challenges and deliver meaningful results.",
  },
  {
    icon: TrendingUp,
    title: "Built for Growth",
    description:
      "We help businesses adopt practical technologies and build foundations for sustainable progress.",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="relative overflow-hidden bg-navy py-20 sm:py-28 lg:py-32">
      {/* Single subtle decorative ring, matches Hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 -left-40 h-96 w-96 rounded-full border border-white/[0.06]"
      />

      <div className="relative mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 lg:px-8">
        {/* Heading */}
        <div className="lg:sticky lg:top-32 lg:self-start">
          <Reveal>
            <div className="mb-6 flex items-center gap-3">
              <span className="h-px w-8 shrink-0 bg-gold sm:w-10" />
              <span className="text-[11px] font-semibold tracking-[0.18em] text-gold sm:text-xs sm:tracking-[0.2em]">
                THE NORTHBRIDGE DIFFERENCE
              </span>
            </div>
          </Reveal>

          <Reveal delay={80}>
            <h2 className="text-[2rem] leading-[1.15] font-medium tracking-tight text-white sm:text-4xl lg:text-5xl">
              A Better Partner for{" "}
              <span className="text-gold italic">Your Next Step.</span>
            </h2>
          </Reveal>

          <Reveal delay={160}>
            <p className="mt-6 max-w-md text-base leading-8 text-white/70 sm:text-[17px]">
              We combine practical expertise, thoughtful collaboration, and a
              commitment to helping businesses move forward.
            </p>
          </Reveal>
        </div>

        {/* Reasons */}
        <div className="grid gap-x-12 gap-y-12 sm:grid-cols-2 sm:gap-y-14">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;

            return (
              <Reveal key={reason.title} delay={index * 100}>
                <div className="group relative border-t border-white/15 pt-7">
                  {/* Gold rule that extends on hover */}
                  <span
                    aria-hidden="true"
                    className="absolute -top-px left-0 h-px w-12 bg-gold transition-all duration-500 group-hover:w-full"
                  />

                  <div className="flex items-start justify-between">
                    <span className="font-serif text-5xl leading-none font-medium text-white/15 transition-colors duration-300 group-hover:text-gold/60 sm:text-6xl">
                      0{index + 1}
                    </span>
                    <Icon
                      size={28}
                      strokeWidth={1.4}
                      className="text-gold"
                      aria-hidden="true"
                    />
                  </div>

                  <h3 className="mt-8 font-serif text-xl font-medium text-white sm:text-2xl">
                    {reason.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-white/65 sm:text-[15px]">
                    {reason.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;