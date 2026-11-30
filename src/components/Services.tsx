
import Link from "next/link";
import {
  ArrowUpRight,
  Code2,
  MonitorCog,
  Workflow,
  Blocks,
  ShoppingCart,
} from "lucide-react";

const Services = () => {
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

  return (
    <section id="services" className="bg-[#EAF0F6] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        {/* Section Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <div className="mb-6 flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-[#C18B48]" />
            <span className="text-xs font-semibold tracking-[0.2em] text-[#C18B48]">
              WHAT WE OFFER
            </span>
            <span className="h-px w-10 bg-[#C18B48]" />
          </div>

          <h2 className="text-3xl leading-tight font-semibold tracking-tight text-[#101D36] sm:text-4xl lg:text-5xl">
            Solutions Designed Around Your Business.
          </h2>

          <p className="mt-6 text-base leading-8 text-gray-600">
            From digital foundations to smarter business operations,
            we provide the expertise and technology to help you move forward.
          </p>
        </div>

        {/* Service Cards */}
        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <div
                key={service.number}
                className="group border border-gray-200 bg-white p-8 transition duration-300 hover:-translate-y-1 hover:border-[#C18B48] hover:shadow-xl"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-14 w-14 items-center justify-center bg-[#EAF0F6] text-[#244A70] transition group-hover:bg-[#101D36] group-hover:text-white">
                    <Icon size={25} strokeWidth={1.6} />
                  </div>

                  <span className="text-sm font-medium text-gray-300">
                    {service.number}
                  </span>
                </div>

                <h3 className="mt-8 text-xl font-semibold text-[#101D36]">
                  {service.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-gray-500">
                  {service.description}
                </p>

                <Link
                  href="#contact"
                  className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-[#244A70] transition group-hover:text-[#C18B48]"
                >
                  Discuss Your Project
                  <ArrowUpRight size={16} />
                </Link>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default Services;
