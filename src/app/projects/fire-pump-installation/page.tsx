
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowUpRight,
  MapPin,
  CalendarDays,
  Flame,
  Settings,
} from "lucide-react";

const gallery = [
  {
    title: "Fire Pump set supply",
    image: "/images/fire-systems/fire-pump-set-supply.jpg",
  },
  {
    title: "Installed fire pump set",
    image: "/images/fire-systems/fire-pump-installation.jpg",
  },
  {
    title: "Installed fire pump set",
    image: "/images/fire-systems/fire-pump-set-installed.jpg",
  },
  {
    title: "Fire pump installed",
    image: "/images/fire-systems/Fire pump Installed.jpeg",
  },
 

];

export default function FirePumpPage() {
  return (
    <main className="bg-[#F7F7F5] text-[#080808]">
      <Navbar />

      <section className="bg-[#080808] text-white py-24 md:py-32">
        <div className="w-[90%] max-w-[1300px] mx-auto">
          <Link href="/projects" className="inline-flex items-center gap-2 text-white/50 text-xs uppercase tracking-wider hover:text-[#83A52F] mb-12">
            <ArrowLeft size={15} /> Back to Projects
          </Link>

          <p className="text-[#83A52F] text-xs font-bold tracking-[0.25em] uppercase mb-6">
            Fire Safety Project
          </p>

          <h1 className="text-4xl md:text-7xl font-semibold leading-tight max-w-5xl">
            Fire Pump <span className="text-[#83A52F]">System</span> Installation
          </h1>

          <p className="text-white/55 max-w-2xl text-base md:text-lg leading-8 mt-8">
            Supplying and installing fire pump systems to support dependable
            fire protection infrastructure.
          </p>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="w-[90%] max-w-[1300px] mx-auto grid lg:grid-cols-[1.2fr_0.8fr] gap-16">
          <div>
            <p className="text-[#83A52F] text-xs font-bold tracking-[0.25em] uppercase mb-5">
              Project Overview
            </p>

            <h2 className="text-3xl md:text-4xl font-semibold mb-7">
              Reliable pumping solutions for fire protection.
            </h2>

            <p className="text-black/55 leading-8 mb-5">
              Comercio International Limited supplies and installs fire pump
              systems designed to support the water supply requirements of
              fire protection installations.
            </p>

            <p className="text-black/55 leading-8">
              Our fire pump solutions include diesel-driven, electric and
              combined pump configurations, subject to project requirements.
              Installation and commissioning support help prepare systems
              for operation.
            </p>
          </div>

          <div className="bg-white p-8 md:p-10 h-fit">
            <p className="text-[#83A52F] text-xs font-bold tracking-[0.2em] uppercase mb-8">
              Project Information
            </p>

            <div className="space-y-7">
              <div className="flex gap-4">
                <Flame className="text-[#83A52F]" size={21} />
                <div>
                  <p className="text-xs text-black/40 mb-2">Project Type</p>
                  <p className="text-sm font-semibold">Fire Pump Installation</p>
                </div>
              </div>

              <div className="flex gap-4">
                <MapPin className="text-[#83A52F]" size={21} />
                <div>
                  <p className="text-xs text-black/40 mb-2">Location</p>
                  <p className="text-sm font-semibold">Not specified</p>
                </div>
              </div>

              <div className="flex gap-4">
                <CalendarDays className="text-[#83A52F]" size={21} />
                <div>
                  <p className="text-xs text-black/40 mb-2">Year</p>
                  <p className="text-sm font-semibold">Not specified</p>
                </div>
              </div>

              <div className="flex gap-4">
                <Settings className="text-[#83A52F]" size={21} />
                <div>
                  <p className="text-xs text-black/40 mb-2">System Options</p>
                  <p className="text-sm font-semibold">
                    Diesel / Electric / Combined
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-20 md:py-28">
        <div className="w-[90%] max-w-[1300px] mx-auto">
          <p className="text-[#83A52F] text-xs font-bold tracking-[0.25em] uppercase mb-5">
            Project Gallery
          </p>

          <h2 className="text-3xl md:text-5xl font-semibold mb-12">
            The fire pump installation.
          </h2>

          <div className="grid md:grid-cols-3 gap-5">
            {gallery.map((item, ) => (
              <div key={item.title} className="group">
                <div className="relative aspect-[4/3] overflow-hidden bg-[#E9E9E5]">
  <Image
    src={item.image}
    alt={item.title}
    fill
    className="object-cover transition-transform duration-700 group-hover:scale-105"
    sizes="(max-width: 768px) 100vw, 33vw"
  />
</div>
                
                <h3 className="font-semibold text-lg mt-5">{item.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="w-[90%] max-w-[1300px] mx-auto bg-[#83A52F] p-9 md:p-16 flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
          <h2 className="text-3xl md:text-5xl font-semibold max-w-2xl">
            Let&apos;s discuss your fire pump requirements.
          </h2>

          <Link href="/contact" className="inline-flex items-center gap-3 bg-[#080808] text-white px-7 py-5 text-xs font-bold uppercase tracking-wider hover:bg-white hover:text-[#080808] transition-colors shrink-0">
            Contact Our Team <ArrowUpRight size={16} />
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}
