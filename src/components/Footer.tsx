
import Link from "next/link";
import Image from "next/image";
import {
  ArrowUpRight,
  Phone,
  Mail,
  MapPin,
} from "lucide-react";

const quickLinks = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
  { name: "Our Services", href: "/services" },
  { name: "Our Projects", href: "/projects" },
  { name: "Contact", href: "/contact" },
];

const services = [
  "Water Tank Sales & Installation",
  "Fire Pump Systems",
  "Integrated Safety Systems",
  "Maintenance & Support",
];

export default function Footer() {
  return (
    <footer className="bg-[#050505] px-6 pb-8 pt-20 text-white md:px-12 lg:px-20">
      <div className="mx-auto max-w-7xl">

        <div className="grid gap-14 border-b border-white/15 pb-16 md:grid-cols-2 lg:grid-cols-4">

          {/* Company */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-block">
              <Image
                src="/images/cil-logo.png"
                alt="Comercio International Limited"
                width={180}
                height={100}
                className="h-auto w-40 object-contain"
              />
            </Link>

            <p className="mt-7 max-w-xs text-sm leading-7 text-white/50">
              Delivering dependable water storage, fire protection and
              integrated safety solutions across Nigeria.
            </p>

            <p className="mt-6 text-xs font-bold uppercase tracking-[0.25em] text-[#83A52F]">
              Engineered for Excellence
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="mb-7 text-xs font-bold uppercase tracking-[0.2em] text-[#83A52F]">
              Explore
            </h3>

            <ul className="space-y-4">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/60 transition-colors hover:text-[#83A52F]"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="mb-7 text-xs font-bold uppercase tracking-[0.2em] text-[#83A52F]">
              Our Services
            </h3>

            <ul className="space-y-4">
              {services.map((service) => (
                <li
                  key={service}
                  className="text-sm leading-6 text-white/60"
                >
                  {service}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-7 text-xs font-bold uppercase tracking-[0.2em] text-[#83A52F]">
              Get in Touch
            </h3>

            <div className="space-y-6">
              <a
                href="tel:+2348111441242"
                className="flex items-start gap-3 text-sm leading-6 text-white/60 transition-colors hover:text-[#83A52F]"
              >
                <Phone size={17} className="mt-1 shrink-0" />
                +234 (811) 144-1242
              </a>

             <div className="flex items-start gap-3 text-sm leading-6 text-white/60">
  <Mail size={17} className="mt-1 shrink-0" />

  <div className="flex flex-col">
    <a
      href="mailto:info@comerciointl.com"
      className="break-all transition-colors hover:text-[#83A52F]"
    >
      info@comerciointl.com
    </a>

    <a
      href="mailto:comerciointernationalltd@gmail.com"
      className="break-all transition-colors hover:text-[#83A52F]"
    >
      comerciointernationalltd@gmail.com
    </a>
  </div>
</div>

              <div className="flex items-start gap-3 text-sm leading-6 text-white/60">
                <MapPin size={17} className="mt-1 shrink-0" />
                10 Kayode Odunaro Close, Journalist Estate Phase 2,
                Arepo, Ogun State, Nigeria.
              </div>
            </div>

            <Link
              href="/contact"
              className="mt-8 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-widest text-[#83A52F] transition-colors hover:text-white"
            >
              Start a Conversation
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col justify-between gap-5 pt-8 text-xs text-white/40 md:flex-row md:items-center">
          <p>
            © {new Date().getFullYear()} Comercio International Limited.
            All rights reserved.
          </p>

          <p>
            Designed By Ambitious Alliance
          </p>
        </div>

      </div>
    </footer>
  );
}
