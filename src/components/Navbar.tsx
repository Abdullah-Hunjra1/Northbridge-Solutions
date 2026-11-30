
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const Navbar = () => {
  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Services", href: "#services" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <header className="fixed top-0 z-50 w-full border-b border-gray-100 bg-white/95 backdrop-blur-md">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-8">
        <Link href="#home" className="flex flex-col">
          <span className="text-xl font-bold tracking-[0.12em] text-[#101D36]">
            NORTHBRIDGE
          </span>
          <span className="text-[9px] font-medium tracking-[0.2em] text-gray-500">
            BUSINESS & TECHNOLOGY
          </span>
        </Link>

        <div className="hidden items-center gap-9 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-gray-600 transition hover:text-[#244A70]"
            >
              {link.name}
            </Link>
          ))}
        </div>

        <Link
          href="#contact"
          className="hidden items-center gap-2 bg-[#101D36] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#244A70] sm:flex"
        >
          Get a Quote
          <ArrowUpRight size={16} />
        </Link>
      </nav>
    </header>
  );
};

export default Navbar;
