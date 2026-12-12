
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowUpRight,
  MapPin,
  CalendarDays,
  Droplets,
} from "lucide-react";

const gallery = [
  {
    title: "Tank Panel Installation",
    description: "Installation and assembly of the GRP tank panels.",
    image: "/images/projects/kogi-grp-tank/installation-1.jpg",
  },
  {
    title: "Tank Structure",
    description: "The assembled tank structure during the project.",
    image: "/images/projects/kogi-grp-tank/installation-2.jpg",
  },
  {
    title: "Completed Installation",
    description: "The completed GRP water storage installation.",
    image: "/images/projects/kogi-grp-tank/main.jpg",
  },
];

export default function KogiGrpTankPage() {
  return (
    <main className="bg-[#F7F7F5] text-[#080808]">
      <Navbar />

      {/* HERO */}
      <section className="bg-[#080808] text-white pt-24 pb-20 md:pt-32 md:pb-28">
        <div className="w-[90%] max-w-[1300px] mx-auto">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-white/50 text-xs uppercase tracking-wider hover:text-[#83A52F] transition-colors mb-12"
          >
            <ArrowLeft size={15} />
            Back to Projects
          </Link>

          <p className="text-[#83A52F] text-xs font-bold tracking-[0.25em] uppercase mb-6">
            Water Storage Project / 2023
          </p>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-semibold leading-[1.08] tracking-tight max-w-5xl">
            350,000-Litre{" "}
            <span className="text-[#83A52F]">GRP Water Tank</span>{" "}
            Installation
          </h1>

          <p className="text-white/55 max-w-2xl text-base md:text-lg leading-8 mt-8">
            A large-capacity water storage installation delivered in Kogi
            State, demonstrating our commitment to dependable water
            infrastructure solutions.
          </p>
        </div>
      </section>

      {/* PROJECT OVERVIEW */}
      <section className="py-20 md:py-28">
        <div className="w-[90%] max-w-[1300px] mx-auto grid lg:grid-cols-[1.2fr_0.8fr] gap-16">
          <div>
            <p className="text-[#83A52F] text-xs font-bold tracking-[0.25em] uppercase mb-5">
              Project Overview
            </p>

            <h2 className="text-3xl md:text-4xl font-semibold leading-tight mb-7">
              Reliable water storage built for capacity and performance.
            </h2>

            <p className="text-black/55 leading-8 mb-5">
              In 2023, Comercio International Limited supplied and installed
              a 350,000-litre Glass Reinforced Plastic (GRP) water tank in
              Kogi State.
            </p>

            <p className="text-black/55 leading-8">
              The project reflects our experience in providing large-scale
              water storage solutions for facilities with significant
              storage requirements.
            </p>
          </div>

          {/* PROJECT INFORMATION */}
          <div className="bg-white p-8 md:p-10 h-fit">
            <p className="text-[#83A52F] text-xs font-bold tracking-[0.2em] uppercase mb-8">
              Project Information
            </p>

            <div className="space-y-7">
              <div className="flex items-start gap-4">
                <Droplets className="text-[#83A52F]" size={21} />
                <div>
                  <p className="text-xs text-black/40 mb-2">Project Type</p>
                  <p className="text-sm font-semibold">
                    GRP Water Tank Installation
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <MapPin className="text-[#83A52F]" size={21} />
                <div>
                  <p className="text-xs text-black/40 mb-2">Location</p>
                  <p className="text-sm font-semibold">Kogi State, Nigeria</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <CalendarDays className="text-[#83A52F]" size={21} />
                <div>
                  <p className="text-xs text-black/40 mb-2">Year</p>
                  <p className="text-sm font-semibold">2023</p>
                </div>
              </div>
            </div>

            <div className="border-t border-black/10 mt-8 pt-8">
              <p className="text-xs text-black/40 mb-2">Storage Capacity</p>
              <p className="text-3xl font-semibold">
                350,000 <span className="text-[#83A52F]">L</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PROJECT GALLERY */}
      <section className="bg-white py-20 md:py-28">
        <div className="w-[90%] max-w-[1300px] mx-auto">
          <div className="mb-12">
            <p className="text-[#83A52F] text-xs font-bold tracking-[0.25em] uppercase mb-5">
              Project Gallery
            </p>

            <h2 className="text-3xl md:text-5xl font-semibold">
              Behind the installation.
            </h2>

            <p className="text-black/50 text-sm leading-7 max-w-xl mt-5">
              Project photographs will be added here once the approved
              images are available.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {gallery.map((item, ) => (
              <div key={item.title}>
               <div className="relative aspect-[4/3] overflow-hidden bg-[#E9E9E5]">
  <Image
    src={item.image}
    alt={item.title}
    fill
    className="object-cover transition-transform duration-700 group-hover:scale-105"
    sizes="(max-width: 768px) 100vw, 33vw"
  />
</div>
                <h3 className="font-semibold text-lg mt-5">
                  {item.title}
                </h3>

                <p className="text-sm text-black/45 leading-6 mt-2">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-28">
        <div className="w-[90%] max-w-[1300px] mx-auto bg-[#83A52F] p-9 md:p-16 flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
          <div className="max-w-2xl">
            <p className="text-black/55 text-xs font-bold tracking-[0.2em] uppercase mb-5">
              Have a Similar Project?
            </p>

            <h2 className="text-3xl md:text-5xl font-semibold leading-tight">
              Let&apos;s discuss your water storage requirements.
            </h2>
          </div>

          <Link
            href="/contact"
            className="inline-flex items-center gap-3 bg-[#080808] text-white px-7 py-5 text-xs font-bold uppercase tracking-wider hover:bg-white hover:text-[#080808] transition-colors shrink-0"
          >
            Talk to Our Team <ArrowUpRight size={16} />
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}
