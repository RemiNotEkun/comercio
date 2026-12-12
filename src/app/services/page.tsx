
import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  ArrowUpRight,
  Droplets,
  Flame,
  ShieldCheck,
  Wrench,
  Settings,
  Headset,
} from "lucide-react";


const services = [
  {
    number: "01",
    title: "Water Tank Sales & Installation",
    description:
      "We provide dependable water storage solutions, from product supply to professional installation. Our solutions are designed to meet the storage requirements of residential, commercial and industrial facilities.",
    image: "/images/projects/borno-tank/main.jpg",
    imageAlt: "Large galvanized steel water storage tank installation",
    features: [
      "Galvanized steel Braithwaite tanks",
      "Glass Reinforced Plastic (GRP) tanks",
      "Tank supply and installation",
      "Site assessment and technical guidance",
    ],
    icon: Droplets,
  },
  {
    number: "02",
    title: "Fire Pump Systems",
    description:
      "We supply and install reliable fire pump systems designed to support effective fire protection infrastructure and meet the operational demands of different facilities.",
    image: "/images/fire-systems/fire-pump-installation.jpg",
    imageAlt: "Fire pump installation",
    features: [
      "Diesel-driven fire pumps",
      "Electric fire pumps",
      "Combined fire pump systems",
      "Installation, testing and commissioning",
    ],
    icon: Flame,
  },
  {
    number: "03",
    title: "Integrated Fire & Safety Systems",
    description:
      "We deliver integrated fire detection and suppression solutions to help protect people, property and critical infrastructure.",
    image: "/images/fire-systems/fire-hydrant-hose-cabinet.jpg",
    imageAlt: "Fire hydrant and hose cabinet installation",
    features: [
      "Fire alarm and detection systems",
      "Smoke, heat and flame detectors",
      "Sprinkler and hydrant systems",
      "FM200, Novec 1230 and CO₂ suppression",
      "Foam systems and fire extinguishers",
    ],
    icon: ShieldCheck,
  },
];


const supportServices = [
  {
    title: "Maintenance & Technical Support",
    description:
      "Ongoing maintenance and technical assistance to help keep installed systems dependable and operational.",
    icon: Wrench,
  },
  {
    title: "Custom Engineering Solutions",
    description:
      "Practical solutions developed around each project's site conditions, technical requirements and operational needs.",
    icon: Settings,
  },
  {
    title: "Consultancy & Customer Support",
    description:
      "Technical guidance and responsive support to help clients make informed decisions throughout their projects.",
    icon: Headset,
  },
];

export default function ServicesPage() {
  return (
    <main className="bg-[#F7F7F5] text-[#080808]">
      <Navbar />

      {/* HERO */}
      <section className="relative min-h-[520px] bg-[#080808] text-white flex items-center overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(5,5,5,0.96)_0%,rgba(5,5,5,0.82)_55%,rgba(5,5,5,0.35)_100%)] z-10" />

        <div className="relative z-20 w-[90%] max-w-[1300px] mx-auto py-28">
          <p className="text-[#83A52F] text-xs font-bold tracking-[0.3em] uppercase mb-6">
            What We Do
          </p>

          <h1 className="text-5xl md:text-7xl font-semibold tracking-tight max-w-4xl leading-[1.05]">
            Engineering solutions built around{" "}
            <span className="text-[#83A52F]">your needs.</span>
          </h1>

          <p className="text-white/65 text-base md:text-lg max-w-2xl mt-8 leading-8">
            From dependable water storage to advanced fire protection systems,
            we deliver practical engineering solutions for businesses and
            infrastructure across Nigeria.
          </p>

          <Link
            href="/contact"
            className="inline-flex items-center gap-3 mt-10 bg-[#83A52F] text-[#080808] px-7 py-4 text-xs font-bold uppercase tracking-wider hover:bg-white transition-colors"
          >
            Discuss a Project <ArrowUpRight size={16} />
          </Link>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="py-24 md:py-32">
        <div className="w-[90%] max-w-[1300px] mx-auto grid md:grid-cols-2 gap-12 md:gap-24 items-start">
          <div>
            <p className="text-[#83A52F] text-xs font-bold tracking-[0.25em] uppercase mb-5">
              Our Expertise
            </p>
            <h2 className="text-4xl md:text-5xl font-semibold leading-tight">
              The right systems. The right expertise.{" "}
              <span className="text-[#83A52F]">One trusted partner.</span>
            </h2>
          </div>

          <p className="text-black/60 text-base md:text-lg leading-8">
            At Comercio International Limited, we focus on supplying,
            installing and supporting essential water storage and fire safety
            systems. We combine technical knowledge, quality products and a
            commitment to dependable service to deliver solutions that work
            for our clients.
          </p>
        </div>
      </section>

      
      {/* MAIN SERVICES */}
      <section className="pb-24 md:pb-32">
        <div className="w-[90%] max-w-[1300px] mx-auto">
          <div className="flex items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-[#83A52F] text-xs font-bold tracking-[0.25em] uppercase mb-4">
                What We Offer
              </p>
              <h2 className="text-3xl md:text-5xl font-semibold">
                Our Core Services
              </h2>
            </div>

            <p className="hidden md:block text-black/45 text-sm max-w-xs leading-6">
              Purpose-driven engineering services for essential infrastructure.
            </p>
          </div>

          <div className="space-y-10">
            {services.map((service) => {
              const Icon = service.icon;

              return (
                <article
                  key={service.number}
                  className="grid lg:grid-cols-2 gap-8 lg:gap-14 border-t border-black/15 pt-10 md:pt-14"
                >
                  {/* Service image */}
                  <div className="relative h-[280px] md:h-[380px] lg:h-[420px] overflow-hidden bg-black/5 group">
                    <Image
                      src={service.image}
                      alt={service.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 90vw, 45vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/35 to-transparent" />

                    <span className="absolute bottom-6 left-6 text-white text-sm font-semibold tracking-widest">
                      {service.number}
                    </span>
                  </div>

                  {/* Service content */}
                  <div className="flex flex-col justify-center">
                    <div className="w-14 h-14 bg-[#83A52F]/10 flex items-center justify-center text-[#83A52F] mb-7">
                      <Icon size={27} strokeWidth={1.5} />
                    </div>

                    <h3 className="text-2xl md:text-3xl font-semibold leading-tight mb-5">
                      {service.title}
                    </h3>

                    <p className="text-black/55 leading-8 text-sm md:text-base mb-8">
                      {service.description}
                    </p>

                    <div className="bg-white p-7 md:p-9">
                      <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#83A52F] mb-6">
                        Service Includes
                      </p>

                      <ul className="space-y-4">
                        {service.features.map((feature) => (
                          <li
                            key={feature}
                            className="flex items-start gap-3 text-sm text-black/65"
                          >
                            <span className="w-1.5 h-1.5 bg-[#83A52F] mt-1.5 shrink-0" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>


      {/* SUPPORT SERVICES */}
      <section className="bg-[#080808] text-white py-24 md:py-32">
        <div className="w-[90%] max-w-[1300px] mx-auto">
          <div className="max-w-2xl mb-16">
            <p className="text-[#83A52F] text-xs font-bold tracking-[0.25em] uppercase mb-5">
              Beyond Installation
            </p>
            <h2 className="text-4xl md:text-5xl font-semibold leading-tight">
              Support that continues{" "}
              <span className="text-[#83A52F]">beyond delivery.</span>
            </h2>
            <p className="text-white/50 leading-8 mt-6">
              Our relationship with clients does not end when a system is
              installed. We remain committed to providing practical support
              throughout the life of a project.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-px bg-white/15">
            {supportServices.map((service) => {
              const Icon = service.icon;

              return (
                <div
                  key={service.title}
                  className="bg-[#080808] p-8 md:p-10 hover:bg-[#111111] transition-colors"
                >
                  <Icon
                    size={30}
                    strokeWidth={1.4}
                    className="text-[#83A52F] mb-10"
                  />
                  <h3 className="text-xl font-semibold mb-4">
                    {service.title}
                  </h3>
                  <p className="text-sm text-white/45 leading-7">
                    {service.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 md:py-32">
        <div className="w-[90%] max-w-[1300px] mx-auto bg-[#83A52F] p-9 md:p-16 flex flex-col md:flex-row items-start md:items-center justify-between gap-10">
          <div className="max-w-2xl">
            <p className="text-[#080808]/60 text-xs font-bold tracking-[0.2em] uppercase mb-5">
              Let&apos;s Work Together
            </p>
            <h2 className="text-3xl md:text-5xl font-semibold leading-tight">
              Have an engineering project in mind?
            </h2>
            <p className="text-[#080808]/65 mt-5 leading-7">
              Talk to our team about your water storage or fire safety
              requirements.
            </p>
          </div>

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
