
import Link from "next/link";
import { ArrowUpRight, Phone, Mail } from "lucide-react";

export default function ContactCTA() {
  return (
    <section className="bg-[#83A52F] px-6 py-24 text-[#080808] md:px-12 lg:px-20 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_0.7fr] lg:items-end">
          <div>
            <p className="mb-6 text-xs font-bold uppercase tracking-[0.3em]">
              Have a Project in Mind?
            </p>

            <h2 className="max-w-4xl text-5xl font-bold leading-[1.05] tracking-tight md:text-6xl lg:text-7xl">
              Let&apos;s Build Something That Lasts.
            </h2>

            <p className="mt-7 max-w-xl text-base leading-8 text-black/70">
              From water storage installations to advanced fire protection
              systems, Comercio International Limited is ready to help you
              find the right engineering solution.
            </p>

            <Link
              href="/contact"
              className="mt-10 inline-flex items-center gap-4 bg-[#080808] px-7 py-5 text-sm font-semibold text-white transition-all duration-300 hover:bg-white hover:text-black"
            >
              Discuss Your Project
              <ArrowUpRight size={18} />
            </Link>
          </div>

          <div className="border-t border-black/20 pt-8 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
            <div className="mb-8">
              <div className="flex items-center gap-3">
                <Phone size={18} />
                <p className="text-xs font-bold uppercase tracking-[0.2em]">
                  Call Our Team
                </p>
              </div>

              <a
                href="tel:+2348111441242"
                className="mt-4 block text-xl font-bold transition-opacity hover:opacity-60"
              >
                +234 (811) 144-1242
              </a>
            </div>

            <div className="border-t border-black/20 pt-8">
              <div className="flex items-center gap-3">
                <Mail size={18} />
                <p className="text-xs font-bold uppercase tracking-[0.2em]">
                  Send an Email
                </p>
              </div>

            <div className="flex flex-col gap-2">
  <a
    href="mailto:info@comerciointl.com"
    className="block break-all text-lg font-bold transition-opacity hover:opacity-60"
  >
    info@comerciointl.com
  </a>

  <a
    href="mailto:comerciointernationalltd@gmail.com"
    className="block break-all text-lg font-bold transition-opacity hover:opacity-60"
  >
    comerciointernationalltd@gmail.com
  </a>
</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
