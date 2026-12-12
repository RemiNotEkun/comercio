
import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  ArrowLeft,
  ArrowUpRight,
  MapPin,
  CalendarDays,
  Flame,
  ShieldCheck,
} from "lucide-react";

const gallery = [
  {
    title: "Fire Hydrant Pipe Installation",
    image: "/images/fire-systems/fire-hydrant-pipes-installation.jpg",
  },
  {
    title: "Hose Cabinet Installation",
    image: "/images/fire-systems/fire-hydrant-hose-cabinet.jpg",
  },
  {
    title: "Fire Protection System",
    image: "/images/fire-systems/fire-pump-set-supply.jpg",
  },
];

export default function FireHydrantPage() {
  return (
    <main className="bg-[#F7F7F5] text-[#080808]">
      <Navbar />

      <section className="bg-[#080808] py-24 text-white md:py-32">
        <div className="mx-auto w-[90%] max-w-[1300px]">
          <Link
            href="/projects"
            className="mb-12 inline-flex items-center gap-2 text-xs uppercase tracking-wider text-white/50 hover:text-[#83A52F]"
          >
            <ArrowLeft size={15} />
            Back to Projects
          </Link>

          <p className="mb-6 text-xs font-bold uppercase tracking-[0.25em] text-[#83A52F]">
            Fire Safety Project
          </p>

          <h1 className="max-w-5xl text-4xl font-semibold leading-tight md:text-7xl">
            Fire Hydrant <span className="text-[#83A52F]">System</span> Installation
          </h1>

          <p className="mt-8 max-w-2xl text-base leading-8 text-white/55 md:text-lg">
            Fire protection infrastructure designed to support effective
            emergency response and improve facility safety.
          </p>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="mx-auto grid w-[90%] max-w-[1300px] gap-16 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.25em] text-[#83A52F]">
              Project Overview
            </p>

            <h2 className="mb-7 text-3xl font-semibold md:text-4xl">
              Fire protection infrastructure that matters.
            </h2>

            <p className="mb-5 leading-8 text-black/55">
              Comercio International Limited undertakes fire hydrant
              installation projects, including hydrant pipework, hose
              cabinets and system commissioning.
            </p>

            <p className="leading-8 text-black/55">
              Our work focuses on delivering practical fire protection
              infrastructure that supports the safety requirements of
              commercial and industrial facilities.
            </p>
          </div>

          <div className="h-fit bg-white p-8 md:p-10">
            <p className="mb-8 text-xs font-bold uppercase tracking-[0.2em] text-[#83A52F]">
              Project Information
            </p>

            <div className="space-y-7">
              <div className="flex gap-4">
                <Flame className="text-[#83A52F]" size={21} />
                <div>
                  <p className="mb-2 text-xs text-black/40">Project Type</p>
                  <p className="text-sm font-semibold">Fire Hydrant System</p>
                </div>
              </div>

              <div className="flex gap-4">
                <MapPin className="text-[#83A52F]" size={21} />
                <div>
                  <p className="mb-2 text-xs text-black/40">Location</p>
                  <p className="text-sm font-semibold">Not specified</p>
                </div>
              </div>

              <div className="flex gap-4">
                <CalendarDays className="text-[#83A52F]" size={21} />
                <div>
                  <p className="mb-2 text-xs text-black/40">Year</p>
                  <p className="text-sm font-semibold">2023</p>
                </div>
              </div>

              <div className="flex gap-4">
                <ShieldCheck className="text-[#83A52F]" size={21} />
                <div>
                  <p className="mb-2 text-xs text-black/40">Specialisation</p>
                  <p className="text-sm font-semibold">Fire Protection</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-20 md:py-28">
        <div className="mx-auto w-[90%] max-w-[1300px]">
          <p className="mb-5 text-xs font-bold uppercase tracking-[0.25em] text-[#83A52F]">
            Project Gallery
          </p>

          <h2 className="mb-12 text-3xl font-semibold md:text-5xl">
            Installation and project details.
          </h2>

          <div className="grid gap-5 md:grid-cols-3">
            {gallery.map((item) => (
              <div key={item.title}>
                <div className="relative aspect-[4/3] overflow-hidden bg-[#E9E9E5]">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover transition-transform duration-700 hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>

                <h3 className="mt-5 text-lg font-semibold">
                  {item.title}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="mx-auto flex w-[90%] max-w-[1300px] flex-col items-start justify-between gap-8 bg-[#83A52F] p-9 md:flex-row md:items-center md:p-16">
          <h2 className="max-w-2xl text-3xl font-semibold md:text-5xl">
            Need a dependable fire protection solution?
          </h2>

          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center gap-3 bg-[#080808] px-7 py-5 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-white hover:text-[#080808]"
          >
            Contact Our Team
            <ArrowUpRight size={16} />
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}
