"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";

const projects = [
  {
    number: "01",
    category: "Water Tanks",
    title: "392,000 Litres Galvanized Steel Braithwaite Tank",
    location: "Borno State",
    year: "2023",
    description: "Supply and installation of a large-capacity galvanized steel water storage tank.",
    image: "/images/projects/borno-tank/main.jpg",
  },
  {
    number: "02",
    category: "Water Tanks",
    title: "350,000 Litres GRP Tank",
    location: "Kogi State",
    year: "2023",
    description: "Installation of a GRP water storage tank.",
    image: "/images/projects/kogi-grp-tank/main.jpg"
  },
  {
    number: "03",
    category: "Water Tanks",
    title: "58,000 Litres Galvanized Steel Braithwaite Tank",
    location: "Kogi State",
    year: "2023",
    description: "Supply and installation of a galvanized steel water storage tank.",
    image: "/images/projects/kogi-braithwaite-tank/main.jpg"
  },
  {
    number: "04",
    category: "Water Tanks",
    title: "76,000 Litres Galvanized Steel Braithwaite Tank",
    location: "Edo State",
    year: "2023",
    description: "Supply and installation of a galvanized steel water storage tank.",
    image: "/images/projects/edo-tank/main.jpg"
  },
  {
    number: "05",
    category: "Fire Safety",
    title: "Fire Hydrant System",
    location: "",
    year: "2023",
    description: "Installation and commissioning of a fire hydrant system.",
    image: "/images/fire-systems/fire-hydrant-hose-cabinet.jpg"
  },
  {
    number: "06",
    category: "Fire Safety",
    title: "Fire Pump Installation",
    location: "",
    year: "2024",
    description: "Supply and installation of fire pump equipment.",
    image: "/images/fire-systems/fire-pump-installation.jpg"
  },
];

const filters = ["All Projects", "Water Tanks", "Fire Safety"];

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState("All Projects");

  const filteredProjects =
    activeFilter === "All Projects"
      ? projects
      : projects.filter((project) => project.category === activeFilter);

  return (
    <section id="projects" className="bg-[#F7F7F5] px-6 py-24 md:px-12 lg:px-20 lg:py-32">
      <div className="mx-auto max-w-7xl">

        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.3em] text-[#83A52F]">
              Our Portfolio
            </p>

            <h2 className="text-4xl font-bold leading-tight tracking-tight text-[#080808] md:text-5xl lg:text-6xl">
              Our Work.
              <span className="text-[#83A52F]"> Our Commitment.</span>
            </h2>
          </div>

          <p className="max-w-md text-base leading-8 text-gray-500">
            A selection of our water storage and fire safety installations,
            demonstrating our commitment to quality and reliable engineering.
          </p>
        </div>

        {/* Filters */}
        <div className="mt-14 flex flex-wrap gap-3">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-5 py-3 text-xs font-semibold transition-colors ${
                activeFilter === filter
                  ? "bg-[#83A52F] text-black"
                  : "border border-black/10 bg-white text-gray-600 hover:border-[#83A52F]"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Project cards */}
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {filteredProjects.map((project) => (
            <article
              key={project.number}
              className="group overflow-hidden border border-black/10 bg-white"
            >
              {/* Image placeholder */}
             <div className="relative aspect-[16/9] overflow-hidden bg-[#E8E9E3]">
  <Image
  src={project.image}
  alt={project.title}
  fill
  className="object-cover transition-transform duration-700 group-hover:scale-105"
  sizes="(max-width: 768px) 100vw, 50vw"
/>

  <span className="absolute left-5 top-5 z-10 bg-[#080808] px-3 py-2 text-xs font-semibold text-white">
    {project.year}
  </span>
</div>

              <div className="p-7 md:p-9">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#83A52F]">
                    {project.number} / {project.category}
                  </span>

                  <ArrowUpRight
                    size={20}
                    className="shrink-0 text-gray-400 transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#83A52F]"
                  />
                </div>

                <h3 className="mt-5 text-xl font-bold leading-snug text-[#080808] md:text-2xl">
                  {project.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-gray-500">
                  {project.description}
                </p>

                <div className="mt-6 border-t border-black/10 pt-5">
                  <p className="text-xs font-medium uppercase tracking-widest text-gray-400">
                    Location: {project.location}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-16 border-t border-black/10 pt-8">
          <p className="text-sm leading-7 text-gray-500">
            More project photographs and case studies will be added as
            approved project materials become available.
          </p>
        </div>

      </div>
    </section>
  );
}