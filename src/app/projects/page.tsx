
import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ArrowUpRight, ArrowRight } from "lucide-react";

const projects = [
  {
    title: "392,000L Galvanized Steel Braithwaite Tank",
    location: "Borno State",
    year: "2023",
    category: "Water Storage",
    image: "/images/projects/borno-tank/main.jpg",
    href: "/projects/borno-braithwaite-tank",
  },
  {
    title: "350,000L GRP Water Tank",
    location: "Kogi State",
    year: "2023",
    category: "Water Storage",
    image: "/images/projects/kogi-grp-tank/main.jpg",
    href: "/projects/kogi-grp-tank",
  },
  {
    title: "58,000L Galvanized Steel Braithwaite Tank",
    location: "Kogi State",
    year: "2023",
    category: "Water Storage",
    image: "/images/projects/kogi-braithwaite-tank/main.jpg",
    href: "/projects/kogi-braithwaite-tank",
  },
  {
    title: "76,000L Galvanized Steel Braithwaite Tank",
    location: "Edo State",
    year: "2023",
    category: "Water Storage",
    image: "/images/projects/edo-tank/main.jpg",
    href: "/projects/edo-braithwaite-tank",
  },
  {
    title: "Fire Hydrant System Installation",
    location: "Project location to be confirmed",
    year: "",
    category: "Fire Safety",
    image: "/images/fire-systems/fire-hydrant-hose-cabinet.jpg",
    href: "/projects/fire-hydrant-system",
  },
  {
    title: "Fire Pump Set Installation",
    location: "Project location to be confirmed",
    year: "",
    category: "Fire Safety",
    image: "/images/fire-systems/fire-pump-installation.jpg",
    href: "/projects/fire-pump-installation",
  },

  {
    title: "Fire detection suppression system installation",
    year: "",
    category: "Fire Safety",
    image: "/images/fire-systems/fire-alarm-control-panel-configuration.jpg",
    href: "/projects/fire-detection-suppression-system-installation",
  },
];

export default function ProjectsPage() {
  return (
    <main className="bg-[#F7F7F5]">
      <Navbar />

      {/* Projects Hero */}
      <section className="px-6 md:px-12 lg:px-20 pt-20 pb-16 lg:pt-28">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            <p className="text-[#83A52F] text-xs font-bold tracking-[0.25em] uppercase mb-6">
              Our Work / Project Portfolio
            </p>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-semibold tracking-tight leading-[1.05] text-[#080808]">
              Built on
              <br />
              <span className="text-[#83A52F]">Experience.</span>
              <br />
              Proven in
              <br />
              Performance.
            </h1>

            <p className="mt-8 text-gray-600 text-base md:text-lg leading-8 max-w-xl">
              Explore selected engineering projects delivered by Comercio
              International Limited, from large-scale water storage
              installations to dependable fire protection systems.
            </p>

            <div className="mt-10 flex items-center gap-4">
              <Link
                href="#project-list"
                className="inline-flex items-center gap-3 bg-[#83A52F] text-black px-7 py-4 text-sm font-semibold hover:bg-black hover:text-white transition-colors"
              >
                Explore Projects
                <ArrowRight size={18} />
              </Link>
            </div>

            <div className="mt-14 grid grid-cols-2 gap-8 border-t border-gray-300 pt-7 max-w-md">
              <div>
                <p className="text-3xl font-semibold text-black">50+</p>
                <p className="text-xs uppercase tracking-widest text-gray-500 mt-2">
                  Projects Completed
                </p>
              </div>
              <div>
                <p className="text-3xl font-semibold text-black">10+</p>
                <p className="text-xs uppercase tracking-widest text-gray-500 mt-2">
                  Years of Experience
                </p>
              </div>
            </div>
          </div>

          {/* Main hero photograph */}
          <div className="relative min-h-[380px] md:min-h-[520px] bg-[#20231B] overflow-hidden">
            <Image
              src="/images/projects/projects-hero.jpg"
              alt="Comercio International engineering project"
              fill
              priority
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

            <div className="absolute bottom-0 left-0 p-7 md:p-10 text-white">
              <p className="text-xs tracking-[0.2em] uppercase text-[#B5D66A] mb-3">
                Engineering in Action
              </p>
              <p className="text-2xl md:text-3xl font-semibold max-w-sm">
                Solutions designed to perform. Installations built to last.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Project Portfolio */}
      <section id="project-list" className="px-6 md:px-12 lg:px-20 py-20 bg-white">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-[#83A52F] text-xs font-bold tracking-[0.25em] uppercase mb-4">
              Selected Projects
            </p>
            <h2 className="text-4xl md:text-5xl font-semibold tracking-tight text-black">
              Our Project Portfolio
            </h2>
          </div>

          <p className="text-gray-500 leading-7 max-w-md">
            A selection of our work across water storage infrastructure and
            fire protection systems.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-12">
          {projects.map((project, ) => (
            <Link
              href={project.href}
              key={project.title}
              className="group block"
            >
              <div className="relative aspect-[4/3] bg-[#E8E9E4] overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />

                <div className="absolute top-4 left-4 bg-[#83A52F] text-black text-[10px] font-bold uppercase tracking-widest px-3 py-2">
                  {project.category}
                </div>

                <div className="absolute bottom-4 right-4 w-11 h-11 bg-white text-black flex items-center justify-center transition-colors group-hover:bg-[#83A52F]">
                  <ArrowUpRight size={20} />
                </div>
              </div>

              <div className="pt-5">
                <div className="flex items-center gap-3 text-[10px] uppercase tracking-widest text-gray-500 mb-3">
                  <span>{project.location}</span>
                  {project.year && (
                    <>
                      <span className="w-1 h-1 rounded-full bg-[#83A52F]" />
                      <span>{project.year}</span>
                    </>
                  )}
                </div>

                <h3 className="text-xl font-semibold leading-snug text-black group-hover:text-[#83A52F] transition-colors">
                  {project.title}
                </h3>

                <p className="mt-4 text-sm font-semibold flex items-center gap-2 text-black">
                  View Project
                  <ArrowRight size={16} />
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Closing CTA */}
      <section className="bg-[#83A52F] px-6 md:px-12 lg:px-20 py-20">
        <div className="max-w-4xl">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-black/60 mb-5">
            Have a Project in Mind?
          </p>
          <h2 className="text-4xl md:text-6xl font-semibold tracking-tight text-black leading-tight">
            Let&apos;s engineer a solution together.
          </h2>
          <Link
            href="/contact"
            className="inline-flex items-center gap-3 mt-9 bg-black text-white px-7 py-4 text-sm font-semibold hover:bg-white hover:text-black transition-colors"
          >
            Discuss Your Project
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}
