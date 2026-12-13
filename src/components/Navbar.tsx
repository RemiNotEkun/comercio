
"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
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
  const pathname = usePathname();

  return (
    <header className="sticky top-0 left-0 w-full z-[100] bg-white/75 backdrop-blur-xl text-[#252525] border-b border-black/10 shadow-sm">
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
              className={`relative text-[12px] font-medium transition-colors capitalize pb-2 ${
                pathname === link.href
                  ? "text-[#83A52F] after:absolute after:left-0 after:bottom-0 after:w-full after:h-[2px] after:bg-[#83A52F]"
                  : "text-[#252525]/80 hover:text-[#83A52F]"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Desktop CTA */}
        <Link
          href="/contact"
          className="hidden min-[901px]:inline-flex items-center justify-center gap-2 rounded-md bg-[#83A52F] text-[#050505] px-5 py-[13px] text-[11px] font-bold border border-[#83A52F] animate-[breathe_3s_ease-in-out_infinite] hover:animate-none hover:bg-[#6F8E27] hover:border-[#6F8E27] hover:scale-[1.03] transition-all duration-300"
        >
          Get in Touch
          <ArrowUpRight size={15} />
        </Link>

        {/* Mobile Menu Toggle */}
        <button
          className="min-[901px]:hidden flex items-center justify-center bg-transparent border-0 text-[#252525] cursor-pointer"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>
      </nav>

      {/* Mobile Navigation */}
      {menuOpen && (
        <div className="min-[901px]:hidden flex flex-col gap-6 bg-[#F7F7F5]/95 backdrop-blur-xl px-[5%] py-8 border-t border-black/10">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className={`w-fit text-[15px] transition-colors ${
                pathname === link.href
                  ? "text-[#83A52F] border-b-2 border-[#83A52F] pb-2"
                  : "text-[#252525] hover:text-[#83A52F]"
              }`}
            >
              {link.label}
            </Link>
          ))}

          <Link
            href="/contact"
            onClick={() => setMenuOpen(false)}
            className="inline-flex w-fit items-center justify-center gap-2 rounded-md bg-[#83A52F] text-[#050505] px-5 py-4 text-[12px] font-bold border border-[#83A52F] animate-[breathe_3s_ease-in-out_infinite] hover:animate-none hover:bg-[#6F8E27] transition-all duration-300"
          >
            Get in Touch
            <ArrowUpRight size={16} />
          </Link>
        </div>
      )}
    </header>
  );
}
