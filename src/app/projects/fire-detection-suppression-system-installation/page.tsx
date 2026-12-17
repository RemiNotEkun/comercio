import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowUpRight,
  MapPin,
  Flame,
  ShieldCheck,
  Settings,
} from "lucide-react";

const gallery = [
  {
    title: "configuration of fire alarm control panel", 
    image: "/images/fire-systems/fire-alarm-control-panel-configuration.jpg",
  },

  {
    title: "CO2 Fire Extinguishing control panel",
    image: "/images/fire-systems/co2-fire-extinguishing-control-panel.jpg",
  },
  {
    title: "Installation of smoke detector",
    image: "/images/fire-systems/smoke-detector-installation.jpg",
  },

   {
    title: "Installation of Manual Call Point",
    image: "/images/fire-systems/manual-call-point-testing.jpg",
  },

  {
    title: "FM 200 Installation",
    image: "/images/fire-systems/fm200-installation.jpg",
  },
   {
    title: "FM 200 Installed",
    image: "/images/fire-systems/FM 200 Installed.jpeg",
  },
    {
    title: "CO2 suppression system installation",
    image: "/images/fire-systems/co2-suppression-system-installation.jpg",
  },

  {
    title: "Installation of sprinkler for LPG tanks",
    image: "/images/fire-systems/lpg-sprinkler-installation.jpg",
  },
   {
    title: "Installed sprinklers for LPG tanks",
    image: "/images/fire-systems/lpg-sprinklers-installed.jpg",
  },
 
];

export default function FireDetectionPage() {
  return (
    <main className="bg-[#F7F7F5] text-[#080808]">
      <Navbar />

      {/* HERO */}
      <section className="bg-[#080808] text-white py-24 md:py-32">
        <div className="w-[90%] max-w-[1300px] mx-auto">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-white/50 text-xs uppercase tracking-wider hover:text-[#83A52F] transition-colors mb-12"
          >
            <ArrowLeft size={15} />
            Back to Projects
          </Link>

          <p className="text-[#83A52F] text-xs font-bold tracking-[0.25em] uppercase mb-6">
            Fire Safety Project
          </p>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-semibold leading-[1.08] tracking-tight max-w-5xl">
            Fire Detection &{" "}
            <span className="text-[#83A52F]">Suppression</span> System
            Installation
          </h1>

          <p className="text-white/55 max-w-2xl text-base md:text-lg leading-8 mt-8">
            Integrated fire detection and suppression solutions designed to
            identify fire hazards, provide early warnings and support effective
            fire protection across facilities.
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
              Early detection. Effective fire protection.
            </h2>

            <p className="text-black/55 leading-8 mb-5">
              Comercio International Limited provides fire detection and
              suppression system installation services to help protect
              buildings, equipment, personnel and critical infrastructure.
            </p>

            <p className="text-black/55 leading-8 mb-5">
              Our fire detection solutions include smoke, heat and flame
              detectors, manual call points, alarm sounders and fire alarm
              control panels designed to provide timely alerts when fire
              hazards are detected.
            </p>

            <p className="text-black/55 leading-8">
              Our suppression solutions include FM200, Novec 1230, CO2,
              aerosol, foam and sprinkler systems, selected according to
              the protection requirements of each facility.
            </p>
          </div>

          {/* PROJECT INFORMATION */}
          <div className="bg-white p-8 md:p-10 h-fit">
            <p className="text-[#83A52F] text-xs font-bold tracking-[0.2em] uppercase mb-8">
              Project Information
            </p>

            <div className="space-y-7">
              <div className="flex items-start gap-4">
                <Flame className="text-[#83A52F] shrink-0" size={21} />
                <div>
                  <p className="text-xs text-black/40 mb-2">Project Type</p>
                  <p className="text-sm font-semibold">
                    Fire Detection & Suppression Installation
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <MapPin className="text-[#83A52F] shrink-0" size={21} />
                <div>
                  <p className="text-xs text-black/40 mb-2">Location</p>
                  <p className="text-sm font-semibold">
                    
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <ShieldCheck className="text-[#83A52F] shrink-0" size={21} />
                <div>
                  <p className="text-xs text-black/40 mb-2">Protection</p>
                  <p className="text-sm font-semibold">
                    Detection, Alarm & Fire Suppression
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Settings className="text-[#83A52F] shrink-0" size={21} />
                <div>
                  <p className="text-xs text-black/40 mb-2">System Options</p>
                  <p className="text-sm font-semibold">
                    FM200 / Novec 1230 / CO2 / Aerosol / Foam / Sprinklers
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROJECT GALLERY */}
      <section className="bg-white py-20 md:py-28">
        <div className="w-[90%] max-w-[1300px] mx-auto">
          <p className="text-[#83A52F] text-xs font-bold tracking-[0.25em] uppercase mb-5">
            Project Gallery
          </p>

          <h2 className="text-3xl md:text-5xl font-semibold mb-12">
            Fire protection in action.
          </h2>

          <div className="grid md:grid-cols-3 gap-5">
            {gallery.map((item) => (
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

                <h3 className="font-semibold text-lg mt-5">
                  {item.title}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-28">
        <div className="w-[90%] max-w-[1300px] mx-auto bg-[#83A52F] p-9 md:p-16 flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
          <h2 className="text-3xl md:text-5xl font-semibold max-w-2xl">
            Protect your facility with dependable fire safety solutions.
          </h2>

          <Link
            href="/contact"
            className="inline-flex items-center gap-3 bg-[#080808] text-white px-7 py-5 text-xs font-bold uppercase tracking-wider hover:bg-white hover:text-[#080808] transition-colors shrink-0"
          >
            Contact Our Team <ArrowUpRight size={16} />
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}