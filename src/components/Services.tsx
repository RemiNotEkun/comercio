
import Image from "next/image";
import {
  ArrowUpRight,
  Droplets,
  Flame,
  ShieldCheck,
  Wrench,
  Settings2,
  ClipboardCheck,
} from "lucide-react";

const services = [
  {
    number: "01",
    title: "Water Tank Sales & Installation",
    description:
      "Reliable water storage solutions for homes, communities, institutions, industries and large government water schemes.",
    details: [
      "Pressed steel sectional tanks",
      "GRP water tanks",
      "Supply and professional installation",
    ],
    icon: Droplets,
    image: "/images/projects/borno-tank/installation-1.jpg",
    imageAlt: "Braithwaite water tank installation",
  },
  {
    number: "02",
    title: "Fire Pump Systems",
    description:
      "Fire pump solutions designed to protect lives and property, with systems for a range of commercial and industrial applications.",
    details: [
      "Diesel fire pumps",
      "Electric fire pumps",
      "Combined fire pump systems",
    ],
    icon: Flame,
    image: "/images/fire-systems/fire-pump-installation.jpg",
    imageAlt: "Installed industrial fire pump system",
  },
  {
    number: "03",
    title: "Integrated Safety Systems",
    description:
      "Integrated fire detection, alarm and suppression solutions designed to protect property, people and the environment.",
    details: [
      "Fire detection and alarm systems",
      "Sprinkler and foam systems",
      "Gaseous fire suppression systems",
    ],
    icon: ShieldCheck,
    image: "/images/fire-systems/lpg-sprinkler-installation.jpg",
    imageAlt: "Fire sprinkler installation for LPG tanks",
  },
];

const additionalServices = [
  {
    title: "Maintenance & Support",
    description: "Regular checks, servicing and ongoing technical support.",
    icon: Wrench,
  },
  {
    title: "Custom Engineering",
    description: "Tailored systems designed around unique project requirements.",
    icon: Settings2,
  },
  {
    title: "Consulting Services",
    description:
      "Professional advice on safety compliance and infrastructure optimization.",
    icon: ClipboardCheck,
  },
];

const safetyHighlights = [
  {
    title: "Fire Hydrant Systems",
    image: "/images/fire-systems/fire-hydrant-hose-cabinet.jpg",
    alt: "Fire hydrant and hose cabinet",
  },
  {
    title: "Fire Detection",
    image: "/images/fire-systems/smoke-detector-installation.jpg",
    alt: "Smoke detector installation",
  },
  {
    title: "Fire Alarm Systems",
    image: "/images/fire-systems/fire-alarm-control-panel-configuration.jpg",
    alt: "Fire alarm control panel configuration",
  },
  {
    title: "Fire Suppression",
    image: "/images/fire-systems/co2-suppression-system-installation.jpg",
    alt: "CO2 fire suppression system installation",
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="bg-white px-6 py-24 md:px-12 lg:px-20 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.3em] text-[#83A52F]">
              What We Do
            </p>

            <h2 className="text-4xl font-bold leading-tight tracking-tight text-[#080808] md:text-5xl lg:text-6xl">
              Comprehensive solutions.
              <span className="text-[#83A52F]"> Built around you.</span>
            </h2>
          </div>

          <p className="max-w-md text-base leading-8 text-gray-500">
            From system design and project management to installation,
            maintenance and support, we are with you every step of the way.
          </p>
        </div>

        {/* Main service cards */}
        <div className="mt-16 grid gap-5 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <article
                key={service.number}
                className="group flex min-h-[650px] flex-col overflow-hidden border border-black/10 bg-[#F8F8F6] transition-all duration-300 hover:-translate-y-2 hover:bg-[#080808]"
              >
                {/* Service photograph */}
                <div className="relative h-56 w-full overflow-hidden bg-black/10">
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />

                  <span className="absolute bottom-5 left-7 text-xs font-semibold tracking-widest text-white">
                    {service.number} / SERVICE
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-7 md:p-9">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold tracking-widest text-[#83A52F]">
                      ENGINEERED SOLUTIONS
                    </span>

                    <div className="flex h-12 w-12 items-center justify-center bg-[#83A52F]/10 text-[#83A52F] transition-colors group-hover:bg-[#83A52F] group-hover:text-black">
                      <Icon size={23} strokeWidth={1.6} />
                    </div>
                  </div>

                  <h3 className="mt-8 max-w-xs text-2xl font-bold leading-snug text-[#080808] transition-colors group-hover:text-white md:text-3xl">
                    {service.title}
                  </h3>

                  <p className="mt-5 text-sm leading-7 text-gray-500 transition-colors group-hover:text-white/60">
                    {service.description}
                  </p>

                  <div className="mt-8 border-t border-black/10 pt-6 group-hover:border-white/15">
                    <ul className="space-y-4">
                      {service.details.map((detail) => (
                        <li
                          key={detail}
                          className="flex items-start gap-3 text-sm text-gray-600 transition-colors group-hover:text-white/75"
                        >
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#83A52F]" />
                          {detail}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <a
                    href="/contact"
                    className="mt-auto flex items-center gap-2 pt-9 text-sm font-semibold text-[#83A52F]"
                  >
                    Discuss this service
                    <ArrowUpRight size={17} />
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        {/* Integrated safety capabilities */}
        <div className="mt-24">
          <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em] text-[#83A52F]">
                Safety in Action
              </p>

              <h3 className="text-3xl font-bold tracking-tight text-[#080808] md:text-4xl">
                Protection across every system.
              </h3>
            </div>

            <p className="max-w-md text-sm leading-7 text-gray-500">
              From detection and alarms to suppression and firefighting
              infrastructure, explore some of the systems we work with.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {safetyHighlights.map((item) => (
              <div key={item.title} className="group">
                <div className="relative aspect-[4/3] overflow-hidden bg-[#F4F4F1]">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 768px) 50vw, 25vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>

                <h4 className="mt-4 text-sm font-bold text-[#080808]">
                  {item.title}
                </h4>
              </div>
            ))}
          </div>
        </div>

        {/* Additional services */}
        <div className="mt-24">
          <div className="mb-10">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em] text-[#83A52F]">
              Beyond Installation
            </p>

            <h3 className="text-3xl font-bold tracking-tight text-[#080808] md:text-4xl">
              Support at every stage.
            </h3>
          </div>

          <div className="grid border-y border-black/10 md:grid-cols-3">
            {additionalServices.map((service, index) => {
              const Icon = service.icon;

              return (
                <div
                  key={service.title}
                  className={`py-9 md:px-7 ${
                    index !== 0
                      ? "border-t border-black/10 md:border-l md:border-t-0"
                      : ""
                  }`}
                >
                  <Icon
                    size={25}
                    className="text-[#83A52F]"
                    strokeWidth={1.5}
                  />

                  <h4 className="mt-6 text-lg font-bold text-[#080808]">
                    {service.title}
                  </h4>

                  <p className="mt-3 max-w-xs text-sm leading-7 text-gray-500">
                    {service.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-20 flex flex-col items-start justify-between gap-7 bg-[#080808] p-8 md:flex-row md:items-center md:p-12">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#83A52F]">
              Have a project in mind?
            </p>

            <h3 className="mt-4 max-w-xl text-2xl font-bold leading-snug text-white md:text-3xl">
              Let&apos;s engineer the right solution for your needs.
            </h3>
          </div>

          <a
            href="/contact"
            className="inline-flex shrink-0 items-center gap-4 bg-[#83A52F] px-7 py-4 text-sm font-bold text-black transition-colors hover:bg-white"
          >
            Talk to Our Team
            <ArrowUpRight size={18} />
          </a>
        </div>

      </div>
    </section>
  );
}
