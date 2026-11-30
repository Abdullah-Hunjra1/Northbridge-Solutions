
import {
  ShieldCheck,
  Target,
  Users,
  TrendingUp,
} from "lucide-react";

const WhyChooseUs = () => {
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

  return (
    <section className="bg-[#101D36] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        <div className="mx-auto max-w-2xl text-center">
          <div className="mb-6 flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-[#C18B48]" />
            <span className="text-xs font-semibold tracking-[0.2em] text-[#C18B48]">
              THE NORTHBRIDGE DIFFERENCE
            </span>
            <span className="h-px w-10 bg-[#C18B48]" />
          </div>

          <h2 className="text-3xl leading-tight font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
            A Better Partner for Your Next Step.
          </h2>

          <p className="mt-6 text-base leading-8 text-gray-300">
            We combine practical expertise, thoughtful collaboration,
            and a commitment to helping businesses move forward.
          </p>
        </div>

        <div className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;

            return (
              <div
                key={reason.title}
                className="border-t border-white/15 pt-8"
              >
                <div className="flex items-center justify-between">
                  <Icon
                    size={30}
                    strokeWidth={1.5}
                    className="text-[#C18B48]"
                  />
                  <span className="text-sm text-white/30">
                    0{index + 1}
                  </span>
                </div>

                <h3 className="mt-7 text-lg font-semibold text-white">
                  {reason.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-gray-400">
                  {reason.description}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default WhyChooseUs;
