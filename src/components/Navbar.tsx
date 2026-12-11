
"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, ArrowUpRight } from "lucide-react";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 left-0 w-full z-[100] bg-[#080808] text-white border-b border-white/10 shadow-lg">
      <nav className="w-[92%] max-w-[1440px] h-[85px] mx-auto flex items-center justify-between">

        {/* Logo */}
        <Link href="/" className="flex items-center shrink-0">
          <Image
            src="/images/cil-logo.png"
            alt="Comercio International Limited"
            width={100}
            height={65}
            priority
            className="w-[105px] h-[65px] object-contain"
          />
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden min-[901px]:flex items-center gap-[35px]">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-[12px] text-white/75 hover:text-[#83A52F] transition-colors capitalize"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Desktop CTA */}
        <Link
          href="/contact"
          className="hidden min-[901px]:inline-flex items-center justify-center gap-2 !bg-[#83A52F] !text-[#050505] px-5 py-[13px] text-[11px] font-bold border border-[#83A52F] hover:!bg-[#050505] hover:!text-white hover:!border-[#050505] transition-all duration-300"
        >
          Get in Touch
          <ArrowUpRight size={15} />
        </Link>

        {/* Mobile Menu Toggle */}
        <button
          className="min-[901px]:hidden flex items-center justify-center bg-transparent border-0 text-white cursor-pointer"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>
      </nav>

      {/* Mobile Navigation */}
      {menuOpen && (
        <div className="min-[901px]:hidden flex flex-col gap-6 bg-[#080808] px-[5%] py-8 border-t border-white/10">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="text-white text-[15px] hover:text-[#83A52F] transition-colors"
            >
              {link.label}
            </Link>
          ))}

          <Link
            href="/contact"
            onClick={() => setMenuOpen(false)}
            className="inline-flex items-center justify-center gap-2 !bg-[#83A52F] !text-[#050505] px-5 py-4 text-[12px] font-bold border border-[#83A52F] hover:!bg-[#050505] hover:!text-white transition-all duration-300"
          >
            Get in Touch
            <ArrowUpRight size={16} />
          </Link>
        </div>
      )}
    </header>
  );
}
